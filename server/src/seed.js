import 'dotenv/config';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { Course } from './models/course.model.js';
import { CourseModule } from './models/module.model.js';
import { Lesson } from './models/lesson.model.js';
import { Quiz } from './models/quiz.model.js';
import { CodeRecall } from './models/recall.model.js';
import { UserProgress } from './models/progress.model.js';
import { Bookmark } from './models/bookmark.model.js';
import { Note } from './models/note.model.js';
import { User } from './models/user.model.js';
import { CaseStudy } from './models/casestudy.model.js';

import { htmlCourse } from './seed-data/html.js';
import { cssCourse } from './seed-data/css.js';
import { javascriptCourse } from './seed-data/javascript.js';
import { reactCourse } from './seed-data/react.js';
import { pythonCourse } from './seed-data/python.js';
import { djangoCourse } from './seed-data/django.js';
import { restApiCourse } from './seed-data/rest-api.js';
import { databaseSqlCourse } from './seed-data/database-sql.js';
import { gitDeploymentCourse } from './seed-data/git-deployment.js';
import { caseStudyDocs } from './seed-data/casestudy.js';

// The nine official curriculum courses, in learning-path order. Each blueprint
// carries its course, its modules, and its fully written lessons (each with
// content, recall activity and quiz). The Hospital Management System case
// study is the running project across every course milestone.
const courseBlueprints = [
  htmlCourse,
  cssCourse,
  javascriptCourse,
  reactCourse,
  pythonCourse,
  djangoCourse,
  restApiCourse,
  databaseSqlCourse,
  gitDeploymentCourse,
];

// Remove a lesson and everything that hangs off it (quiz, recall, progress,
// and any user bookmarks/notes pointing at it). Cleaning up bookmarks and
// notes keeps the library from ever holding dangling references to lessons
// that no longer exist, which would crash the library page.
async function deleteLessons(lessonIds) {
  if (!lessonIds.length) return;
  await Quiz.deleteMany({ lessonId: { $in: lessonIds } });
  await CodeRecall.deleteMany({ lessonId: { $in: lessonIds } });
  await UserProgress.deleteMany({ lessonId: { $in: lessonIds } });
  await Bookmark.deleteMany({ lessonId: { $in: lessonIds } });
  await Note.deleteMany({ lessonId: { $in: lessonIds } });
  await Lesson.deleteMany({ _id: { $in: lessonIds } });
}

// Upsert one course with all of its modules, lessons, recalls and quizzes.
// Idempotency strategy (mirrors the previous seed): lessons are upserted by
// (moduleId, order) so existing slots are reclaimed in place when slugs change
// between seed versions, then any lessons/modules left over from older blueprints
// are removed so stale content never accumulates.
//
// Modules are seeded in THREE phases so the unique (courseId, order) index can
// never reject an insert: stale modules (not in the blueprint) are removed first
// so their order slots are freed, surviving modules are neutralized to high
// orders, and only then are the blueprint modules upserted by slug. This makes
// the seed survive migrations from older curricula where a course had a single
// module sitting at order 1.
async function seedCourse(blueprint) {
  const course = await Course.findOneAndUpdate(
    { slug: blueprint.course.slug },
    { ...blueprint.course, isPublished: true },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
  );

  // Phase 1: remove stale modules (not in the blueprint), cascading their
  // lessons/quizzes/recalls/progress, so their order slots become free.
  const blueprintModuleSlugs = new Set(blueprint.modules.map((moduleDef) => moduleDef.slug));
  const staleModules = await CourseModule.find({ courseId: course._id, slug: { $nin: [...blueprintModuleSlugs] } }).select('_id').lean();
  for (const stale of staleModules) {
    const lessons = await Lesson.find({ moduleId: stale._id }).select('_id').lean();
    await deleteLessons(lessons.map((lesson) => lesson._id));
    await CourseModule.deleteOne({ _id: stale._id });
  }

  // Phase 2: move surviving modules to high orders so the final ordering pass
  // below can never collide with an occupied (courseId, order) slot.
  const survivors = await CourseModule.find({ courseId: course._id }).select('_id').lean();
  for (let i = 0; i < survivors.length; i += 1) {
    await CourseModule.updateOne({ _id: survivors[i]._id }, { $set: { order: 1000 + i } });
  }

  // Phase 3: upsert blueprint modules by slug with their final orders.
  let lessonCount = 0;
  let recallCount = 0;
  let quizCount = 0;

  for (let index = 0; index < blueprint.modules.length; index += 1) {
    const moduleDef = blueprint.modules[index];
    const module = await CourseModule.findOneAndUpdate(
      { courseId: course._id, slug: moduleDef.slug },
      {
        courseId: course._id,
        title: moduleDef.title,
        slug: moduleDef.slug,
        description: moduleDef.description,
        order: index + 1,
        isPublished: true,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
    );
    const createdLessonIds = [];
    for (const lessonDef of moduleDef.lessons) {
      const data = {
        courseId: course._id,
        moduleId: module._id,
        title: lessonDef.title,
        slug: lessonDef.slug,
        type: lessonDef.type,
        difficulty: lessonDef.difficulty,
        order: lessonDef.order,
        estimatedMinutes: lessonDef.estimatedMinutes,
        content: lessonDef.content,
        code: lessonDef.code,
        isPublished: true,
      };
      // Upsert by (moduleId, order) so slots are reclaimed in place when slugs
      // change. NOTE: if a future seed version REORDERS lessons (same slugs at
      // different orders) the order-based upsert would insert alongside the old
      // documents and hit the unique (moduleId, slug) index. Keep lesson order
      // stable within a module across seed versions, or match by slug instead.
      const lesson = await Lesson.findOneAndUpdate(
        { moduleId: module._id, order: data.order },
        data,
        { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
      );
      createdLessonIds.push(lesson._id);
      lessonCount += 1;

      if (lessonDef.recall) {
        await CodeRecall.findOneAndUpdate(
          { lessonId: lesson._id },
          { lessonId: lesson._id, title: `Recall: ${lesson.title}`, ...lessonDef.recall, order: 1 },
          { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
        );
        recallCount += 1;
      }

      if (lessonDef.quiz) {
        await Quiz.findOneAndUpdate(
          { lessonId: lesson._id },
          {
            lessonId: lesson._id,
            title: `${lesson.title} check`,
            passingScore: lessonDef.quiz.passingScore || 70,
            questions: lessonDef.quiz.questions,
          },
          { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
        );
        quizCount += 1;
      }
    }

    // Remove stale lessons that no longer exist in the blueprint.
    const staleLessons = await Lesson.find({ moduleId: module._id, _id: { $nin: createdLessonIds } }).select('_id').lean();
    if (staleLessons.length) await deleteLessons(staleLessons.map((lesson) => lesson._id));
  }

  return { modules: blueprint.modules.length, lessons: lessonCount, recalls: recallCount, quizzes: quizCount };
}

// Fully remove an obsolete course and all of its content.
async function deleteCourse(courseSlug) {
  const course = await Course.findOne({ slug: courseSlug });
  if (!course) return;
  const modules = await CourseModule.find({ courseId: course._id }).select('_id').lean();
  for (const module of modules) {
    const lessons = await Lesson.find({ moduleId: module._id }).select('_id').lean();
    await deleteLessons(lessons.map((lesson) => lesson._id));
    await CourseModule.deleteOne({ _id: module._id });
  }
  await Course.deleteOne({ _id: course._id });
  console.info(`Removed obsolete course "${courseSlug}".`);
}

// WARNING: these courses are DELETED (with their content) by the seed.
// They are the slugs created by previous curriculum versions that have been
// replaced by the nine official courses. Removing them keeps the library
// exactly at the nine official courses after a migration. Deleting a slug that
// does not exist is a no-op. Do not add slugs of courses that administrators
// may create manually through the admin panel — only add slugs known to come
// from older seed versions of this curriculum.
const legacyCourseSlugs = [
  'full-stack-python-developer',
  'react',
  'python',
  'django',
  'sql',
  'git',
  'django-rest-framework',
  'sql-mysql',
  'developer-practices',
];

async function seed() {
  await connectDatabase();

  // Previous curriculum versions shipped a "Full Stack Python Developer"
  // mega-course and additional standalone courses. They have been replaced by
  // the nine official standalone courses, so any legacy courses are removed
  // (idempotent: no-op when the slug does not exist).
  for (const slug of legacyCourseSlugs) {
    await deleteCourse(slug);
  }

  const totals = { modules: 0, lessons: 0, recalls: 0, quizzes: 0 };
  for (const blueprint of courseBlueprints) {
    const result = await seedCourse(blueprint);
    totals.modules += result.modules;
    totals.lessons += result.lessons;
    totals.recalls += result.recalls;
    totals.quizzes += result.quizzes;
  }

  // Hospital Management System — educational case study content.
  for (const doc of caseStudyDocs) {
    await CaseStudy.findOneAndUpdate({ slug: doc.slug }, doc, { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true });
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    await User.findOneAndUpdate(
      { email: adminEmail.toLowerCase() },
      { name: 'Pathway Admin', email: adminEmail.toLowerCase(), passwordHash: await User.hashPassword(adminPassword), role: 'ADMIN' },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }

  console.info(
    `Seeded ${courseBlueprints.length} courses, ${totals.modules} modules, ${totals.lessons} lessons, ` +
    `${totals.recalls} recall activities, ${totals.quizzes} quizzes, and ${caseStudyDocs.length} case-study documents.`,
  );
}

seed().then(disconnectDatabase).catch(async (error) => {
  console.error(error);
  await disconnectDatabase();
  process.exitCode = 1;
});

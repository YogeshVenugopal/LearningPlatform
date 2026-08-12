import assert from 'node:assert/strict';
import test, { after } from 'node:test';
import request from 'supertest';

process.env.JWT_ACCESS_SECRET ||= 'test-access-secret-that-is-long-enough';
process.env.JWT_REFRESH_SECRET ||= 'test-refresh-secret-that-is-long-enough';
process.env.MONGODB_URI ||= process.env.MONGODB_URI_TEST || '';

const { app } = await import('../src/app.js');

test('health endpoint uses the standard API envelope', async () => {
  const response = await request(app).get('/api/health');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { success: true, data: { status: 'ok' } });
});

test('unknown API endpoints use the standard error envelope', async () => {
  const response = await request(app).get('/api/not-real');
  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, 'NOT_FOUND');
});

const integration = process.env.MONGODB_URI_TEST ? test : test.skip;
let disconnectDatabase;

integration('code recall and quick quiz are required before a lesson can be completed', async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI_TEST;
  const database = await import('../src/config/database.js'); disconnectDatabase = database.disconnectDatabase;
  const { Course } = await import('../src/models/course.model.js');
  const { CourseModule } = await import('../src/models/module.model.js');
  const { Lesson } = await import('../src/models/lesson.model.js');
  const { Quiz } = await import('../src/models/quiz.model.js');
  const { CodeRecall } = await import('../src/models/recall.model.js');
  await database.connectDatabase(); await Course.db.dropDatabase();
  const course = await Course.create({ title: 'Test path', slug: 'test-path', description: 'A test course for the learning flow.', isPublished: true });
  const module = await CourseModule.create({ courseId: course._id, title: 'Start', slug: 'start', description: 'Start here for testing.', order: 1, isPublished: true });
  const lesson = await Lesson.create({ courseId: course._id, moduleId: module._id, title: 'First lesson', slug: 'first', type: 'CODE_EXAMPLE', order: 1, isPublished: true, content: { introduction: 'Intro', whyItMatters: 'It matters', keyPoints: ['One point'] } });
  const recall = await CodeRecall.create({ lessonId: lesson._id, title: 'Complete map', type: 'FILL_BLANK', question: 'Which method transforms each value?', code: 'items.______()', options: ['map', 'filter'], correctAnswer: 'map', explanation: 'map returns transformed values.' });
  const quiz = await Quiz.create({ lessonId: lesson._id, title: 'Check', questions: [{ prompt: 'Choose the careful option.', options: ['Guess', 'Verify'], correctAnswers: [1], explanation: 'Verification builds confidence.' }] });
  const client = request.agent(app);
  const register = await client.post('/api/auth/register').send({ name: 'Test Student', email: 'student@example.com', password: 'correct-horse-battery-staple' });
  assert.equal(register.status, 201); const token = register.body.data.accessToken;
  const recallResponse = await client.get(`/api/lessons/${lesson._id}/recall`).set('Authorization', `Bearer ${token}`);
  assert.equal(recallResponse.status, 200); assert.equal(recallResponse.body.data.recall.correctAnswer, undefined);
  const incorrect = await client.post(`/api/recalls/${recall._id}/submit`).set('Authorization', `Bearer ${token}`).send({ answer: 'filter' });
  assert.equal(incorrect.body.data.correct, false);
  const correct = await client.post(`/api/recalls/${recall._id}/submit`).set('Authorization', `Bearer ${token}`).send({ answer: 'map' });
  assert.equal(correct.body.data.correct, true);
  const earlyCompletion = await client.post(`/api/progress/lessons/${lesson._id}`).set('Authorization', `Bearer ${token}`).send({ status: 'COMPLETED' });
  assert.equal(earlyCompletion.status, 409); assert.equal(earlyCompletion.body.error.code, 'LESSON_REQUIREMENTS_INCOMPLETE');
  const quizResponse = await client.get(`/api/lessons/${lesson._id}/quiz`).set('Authorization', `Bearer ${token}`);
  const submitted = await client.post(`/api/quizzes/${quiz._id}/submit`).set('Authorization', `Bearer ${token}`).send({ answers: [{ questionId: quizResponse.body.data.quiz.questions[0]._id, selected: [1] }] });
  assert.equal(submitted.body.data.passed, true);
  const completed = await client.post(`/api/progress/lessons/${lesson._id}`).set('Authorization', `Bearer ${token}`).send({ status: 'COMPLETED' });
  assert.equal(completed.status, 200); assert.equal(completed.body.data.progress.status, 'COMPLETED');
  const forbidden = await client.get('/api/admin/users').set('Authorization', `Bearer ${token}`);
  assert.equal(forbidden.status, 403);
});

integration('every published lesson is directly accessible with no prerequisite locking', async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI_TEST;
  const database = await import('../src/config/database.js');
  const { Course } = await import('../src/models/course.model.js');
  const { CourseModule } = await import('../src/models/module.model.js');
  const { Lesson } = await import('../src/models/lesson.model.js');
  await database.connectDatabase(); await Course.db.dropDatabase();
  const course = await Course.create({ title: 'Open path', slug: 'open-path', description: 'A course with fully open access.', isPublished: true });
  const firstModule = await CourseModule.create({ courseId: course._id, title: 'First module', slug: 'first-module', description: 'The first module.', order: 1, isPublished: true });
  const secondModule = await CourseModule.create({ courseId: course._id, title: 'Second module', slug: 'second-module', description: 'The second module.', order: 2, isPublished: true });
  const laterLesson = await Lesson.create({ courseId: course._id, moduleId: secondModule._id, title: 'Later lesson', slug: 'later', type: 'THEORY', order: 1, isPublished: true, content: { introduction: 'Intro', whyItMatters: 'It matters' } });
  const client = request.agent(app);
  const register = await client.post('/api/auth/register').send({ name: 'Open Student', email: 'open@example.com', password: 'correct-horse-battery-staple' });
  assert.equal(register.status, 201); const token = register.body.data.accessToken;
  const fetch = await client.get(`/api/lessons/${laterLesson._id}`).set('Authorization', `Bearer ${token}`);
  assert.equal(fetch.status, 200);
  const completed = await client.post(`/api/progress/lessons/${laterLesson._id}`).set('Authorization', `Bearer ${token}`).send({ status: 'COMPLETED' });
  assert.equal(completed.status, 200); assert.equal(completed.body.data.progress.status, 'COMPLETED');
  const progress = await client.get('/api/progress').set('Authorization', `Bearer ${token}`);
  assert.equal(progress.body.data.modules.length, 2);
  assert.ok(progress.body.data.modules.every((module) => module.available === true), 'every published module is available');
  assert.ok(progress.body.data.modules.every((module) => module.state !== 'LOCKED'), 'no module is locked');
});

integration('progress summary includes ordered lesson status inside each module', async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI_TEST;
  const database = await import('../src/config/database.js');
  const { Course } = await import('../src/models/course.model.js');
  const { CourseModule } = await import('../src/models/module.model.js');
  const { Lesson } = await import('../src/models/lesson.model.js');
  await database.connectDatabase(); await Course.db.dropDatabase();
  const course = await Course.create({ title: 'Progress path', slug: 'progress-path', description: 'A course for progress summary testing.', isPublished: true, milestoneTitle: 'Progress Milestone' });
  const module = await CourseModule.create({ courseId: course._id, title: 'HTML Basics', slug: 'html-basics', description: 'The first module.', order: 1, isPublished: true });
  const completedLesson = await Lesson.create({ courseId: course._id, moduleId: module._id, title: 'Introduction to HTML', slug: 'introduction-to-html', type: 'THEORY', order: 1, isPublished: true, content: { introduction: 'Intro', whyItMatters: 'It matters' } });
  const inProgressLesson = await Lesson.create({ courseId: course._id, moduleId: module._id, title: 'HTML Document Structure', slug: 'html-document-structure', type: 'THEORY', order: 2, isPublished: true, content: { introduction: 'Intro', whyItMatters: 'It matters' } });
  const notStartedLesson = await Lesson.create({ courseId: course._id, moduleId: module._id, title: 'Basic HTML Tags', slug: 'basic-html-tags', type: 'THEORY', order: 3, isPublished: true, content: { introduction: 'Intro', whyItMatters: 'It matters' } });
  const client = request.agent(app);
  const register = await client.post('/api/auth/register').send({ name: 'Progress Student', email: 'progress@example.com', password: 'correct-horse-battery-staple' });
  assert.equal(register.status, 201); const token = register.body.data.accessToken;
  const markInProgress = await client.post(`/api/progress/lessons/${inProgressLesson._id}`).set('Authorization', `Bearer ${token}`).send({ status: 'IN_PROGRESS' });
  assert.equal(markInProgress.status, 200);
  const markComplete = await client.post(`/api/progress/lessons/${completedLesson._id}`).set('Authorization', `Bearer ${token}`).send({ status: 'COMPLETED' });
  assert.equal(markComplete.status, 200);
  const progress = await client.get('/api/progress').set('Authorization', `Bearer ${token}`);
  assert.equal(progress.status, 200);
  assert.deepEqual(Object.keys(progress.body.data).sort(), ['lessonProgress', 'modules', 'nextLesson', 'overall']);
  const moduleSummary = progress.body.data.modules.find((item) => item.title === 'HTML Basics');
  assert.ok(moduleSummary);
  assert.deepEqual(moduleSummary.lessons, [
    { lessonId: completedLesson._id.toString(), title: 'Introduction to HTML', order: 1, status: 'COMPLETED' },
    { lessonId: inProgressLesson._id.toString(), title: 'HTML Document Structure', order: 2, status: 'IN_PROGRESS' },
    { lessonId: notStartedLesson._id.toString(), title: 'Basic HTML Tags', order: 3, status: 'NOT_STARTED' },
  ]);
});

integration('admins can list, update, publish, and delete courses; students cannot', async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI_TEST;
  const database = await import('../src/config/database.js');
  const { Course } = await import('../src/models/course.model.js');
  const { CourseModule } = await import('../src/models/module.model.js');
  const { Lesson } = await import('../src/models/lesson.model.js');
  const { User } = await import('../src/models/user.model.js');
  await database.connectDatabase(); await Course.db.dropDatabase();
  await User.create({ name: 'Pathway Admin', email: 'admin@test.com', passwordHash: await User.hashPassword('admin-password-123'), role: 'ADMIN' });
  const client = request.agent(app);
  const student = await client.post('/api/auth/register').send({ name: 'Student One', email: 'student-crud@test.com', password: 'correct-horse-battery-staple' });
  const studentToken = student.body.data.accessToken;
  const adminLogin = await client.post('/api/auth/login').send({ email: 'admin@test.com', password: 'admin-password-123' });
  assert.equal(adminLogin.status, 200); const adminToken = adminLogin.body.data.accessToken;
  const forbidden = await client.get('/api/admin/courses').set('Authorization', `Bearer ${studentToken}`);
  assert.equal(forbidden.status, 403);
  const created = await client.post('/api/admin/courses').set('Authorization', `Bearer ${adminToken}`).send({ title: 'Admin Course', slug: 'admin-course', description: 'A course created and managed by an administrator.', level: 'BEGINNER', estimatedHours: 10, isPublished: false });
  assert.equal(created.status, 201); const courseId = created.body.data.course._id;
  const module = await client.post('/api/admin/modules').set('Authorization', `Bearer ${adminToken}`).send({ courseId, title: 'Admin Module', slug: 'admin-module', description: 'A module inside the admin course.', order: 1, isPublished: false });
  const moduleId = module.body.data.module._id;
  await client.post('/api/admin/lessons').set('Authorization', `Bearer ${adminToken}`).send({ courseId, moduleId, title: 'Admin Lesson', slug: 'admin-lesson', type: 'THEORY', order: 1, isPublished: false, content: { introduction: 'Intro', whyItMatters: 'It matters' } });
  const listed = await client.get('/api/admin/courses').set('Authorization', `Bearer ${adminToken}`);
  assert.equal(listed.status, 200);
  assert.equal(listed.body.data.courses.length, 1);
  assert.equal(listed.body.data.courses[0].moduleCount, 1);
  assert.equal(listed.body.data.courses[0].lessonCount, 1);
  const updated = await client.put(`/api/admin/courses/${courseId}`).set('Authorization', `Bearer ${adminToken}`).send({ title: 'Admin Course Updated', isPublished: true });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.course.title, 'Admin Course Updated');
  assert.equal(updated.body.data.course.isPublished, true);
  const deleted = await client.delete(`/api/admin/courses/${courseId}`).set('Authorization', `Bearer ${adminToken}`);
  assert.equal(deleted.status, 200);
  assert.equal(await Course.countDocuments(), 0, 'course removed');
  assert.equal(await CourseModule.countDocuments(), 0, 'modules cascade-deleted');
  assert.equal(await Lesson.countDocuments(), 0, 'lessons cascade-deleted');
});

integration('case study documents are listed and served with sections, tables, and milestones', async () => {
  process.env.MONGODB_URI = process.env.MONGODB_URI_TEST;
  const database = await import('../src/config/database.js');
  const { Course } = await import('../src/models/course.model.js');
  const { CaseStudy } = await import('../src/models/casestudy.model.js');
  await database.connectDatabase(); await Course.db.dropDatabase();
  await CaseStudy.create({
    slug: 'overview', title: 'Hospital Management System', badge: 'Educational Case Study', subtitle: 'A subtitle', intro: 'An intro',
    sections: [{ key: 'modules', title: 'Modules', body: 'The modules', bullets: ['Patients', 'Appointments'], tables: [{ title: 'Roles', headers: ['Role', 'Can do'], rows: [['Receptionist', 'Register patients']] }] }],
    milestones: [{ number: 1, title: 'HTML Hospital Website', description: 'Static pages', courseSlug: 'html' }],
  });
  await CaseStudy.create({ slug: 'reports', title: 'Reports', badge: 'Educational Case Study', subtitle: 's', intro: 'i', sections: [] });

  const list = await request(app).get('/api/case-studies');
  assert.equal(list.status, 200);
  assert.equal(list.body.data.caseStudies.length, 2);
  const overview = list.body.data.caseStudies.find((doc) => doc.slug === 'overview');
  assert.equal(overview.badge, 'Educational Case Study');
  assert.equal(overview.milestones.length, 1);
  assert.equal(overview.sections, undefined, 'list response omits heavy sections');

  const detail = await request(app).get('/api/case-studies/overview');
  assert.equal(detail.status, 200);
  assert.equal(detail.body.data.caseStudy.sections.length, 1);
  assert.equal(detail.body.data.caseStudy.sections[0].bullets[1], 'Appointments');
  assert.equal(detail.body.data.caseStudy.sections[0].tables[0].rows[0][0], 'Receptionist');

  const missing = await request(app).get('/api/case-studies/does-not-exist');
  assert.equal(missing.status, 404);
  assert.equal(missing.body.error.code, 'NOT_FOUND');
});

after(async () => { if (disconnectDatabase) await disconnectDatabase(); });

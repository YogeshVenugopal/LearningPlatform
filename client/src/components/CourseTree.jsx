import { Link } from 'react-router-dom';
import { useState } from 'react';

function LessonStatus({ status }) {
  if (status === 'COMPLETED') return <><span className="course-tree-status-dot">✓</span><span>Done</span></>;
  if (status === 'IN_PROGRESS') return <><span className="course-tree-status-dot">→</span><span>In progress</span></>;
  return <><span className="course-tree-status-dot">·</span><span>Not started</span></>;
}

// Small circular pie-chart ring showing how much of a course, module, or lesson
// is complete. Green fill grows with the percentage; a completed lesson is
// fully green.
function ProgressRing({ percent, label }) {
  const size = 18;
  const radius = (size - 4) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = Math.max(0, Math.min(100, percent));
  const dashOffset = circumference - (filled / 100) * circumference;
  return (
    <svg className={`progress-ring${filled === 100 ? ' progress-ring-complete' : ''}${filled > 0 && filled < 100 ? ' progress-ring-partial' : ''}`} width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label || `${filled}% complete`}>
      <circle className="progress-ring-track" cx={size / 2} cy={size / 2} r={radius} />
      <circle className="progress-ring-fill" cx={size / 2} cy={size / 2} r={radius} strokeDasharray={`${circumference}`} strokeDashoffset={dashOffset} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
    </svg>
  );
}

const lessonPercent = (status) => (status === 'COMPLETED' ? 100 : status === 'IN_PROGRESS' ? 50 : 0);

export function CourseTree({ data, courses }) {
  const [expandedCourses, setExpandedCourses] = useState({});
  const [expandedModules, setExpandedModules] = useState({});
  const groupedCourses = courses
    .map((course) => ({ course, modules: data.filter((module) => String(module.courseId) === String(course._id)).sort((left, right) => left.order - right.order) }))
    .filter((group) => group.modules.length > 0);

  const toggleCourse = (courseId) => setExpandedCourses((current) => ({ ...current, [courseId]: !current[courseId] }));
  const toggleModule = (moduleId) => setExpandedModules((current) => ({ ...current, [moduleId]: !current[moduleId] }));

  return <div className="course-tree">{groupedCourses.map(({ course, modules }) => {
    const courseId = String(course._id);
    const isCourseExpanded = Boolean(expandedCourses[courseId]);
    const lessonCount = modules.reduce((sum, module) => sum + module.totalLessons, 0);
    const completedLessons = modules.reduce((sum, module) => sum + (module.completedLessons || 0), 0);
    const coursePercent = lessonCount ? Math.round((completedLessons / lessonCount) * 100) : 0;
    // "Continue" once the learner has started (any progress); otherwise "Get started".
    const started = completedLessons > 0 || modules.some((module) => module.lessons?.some((lesson) => lesson.status === 'IN_PROGRESS'));

    return <div className="course-tree-group" key={courseId}>
      <div className="course-tree-row">
        <button className="course-tree-button course-tree-button-course" type="button" aria-expanded={isCourseExpanded} onClick={() => toggleCourse(courseId)}>
          <span className="course-tree-button-main">
            <span className="course-tree-chevron" aria-hidden="true">›</span>
            <ProgressRing percent={coursePercent} label={`${course.title}: ${coursePercent}% complete`} />
            <span className="course-tree-copy">
              <strong>{course.title}</strong>
              {course.milestoneTitle && <small>{course.milestoneTitle}</small>}
            </span>
          </span>
          <span className="course-tree-meta">{lessonCount} lessons</span>
        </button>
        <Link className="course-tree-cta" to={`/learn/${course.slug}`}>{started ? 'Continue' : 'Get started'}</Link>
      </div>

      {isCourseExpanded && <div className="course-tree-children course-tree-children-course">{modules.map((module) => {
        const moduleId = String(module.moduleId);
        const isModuleExpanded = Boolean(expandedModules[moduleId]);

        return <div className="course-tree-group" key={moduleId}>
          <button className="course-tree-button course-tree-button-module" type="button" aria-expanded={isModuleExpanded} onClick={() => toggleModule(moduleId)}>
            <span className="course-tree-button-main">
              <span className="course-tree-chevron" aria-hidden="true">›</span>
              <ProgressRing percent={module.percent} label={`${module.title}: ${module.percent}% complete`} />
              <span className="course-tree-copy">
                <strong>{module.title}</strong>
              </span>
            </span>
            <span className="course-tree-meta">{module.totalLessons} lessons</span>
          </button>

          {isModuleExpanded && <div className="course-tree-children course-tree-children-module">{module.lessons.map((lesson) => <div className="course-tree-lesson" key={lesson.lessonId}>
            <span className="course-tree-copy course-tree-lesson-copy">
              <ProgressRing percent={lessonPercent(lesson.status)} label={`${lesson.title}: ${lesson.status === 'COMPLETED' ? 'complete' : 'not complete'}`} />
              <strong>{lesson.title}</strong>
            </span>
            <span className="course-tree-lesson-status course-tree-lesson-status-lower">
              <LessonStatus status={lesson.status} />
            </span>
          </div>)}</div>}
        </div>;
      })}</div>}
    </div>;
  })}</div>;
}

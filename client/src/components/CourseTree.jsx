import { useState } from 'react';

function LessonStatus({ status }) {
  if (status === 'COMPLETED') return <><span className="course-tree-status-dot">✓</span><span>Done</span></>;
  if (status === 'IN_PROGRESS') return <><span className="course-tree-status-dot">→</span><span>In progress</span></>;
  return <><span className="course-tree-status-dot">·</span><span>Not started</span></>;
}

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

    return <div className="course-tree-group" key={courseId}>
      <button className="course-tree-button course-tree-button-course" type="button" aria-expanded={isCourseExpanded} onClick={() => toggleCourse(courseId)}>
        <span className="course-tree-button-main">
          <span className="course-tree-chevron" aria-hidden="true">›</span>
          <span className="course-tree-copy">
            <strong>{course.title}</strong>
            {course.milestoneTitle && <small>{course.milestoneTitle}</small>}
          </span>
        </span>
        <span className="course-tree-meta">{lessonCount} lessons</span>
      </button>

      {isCourseExpanded && <div className="course-tree-children course-tree-children-course">{modules.map((module) => {
        const moduleId = String(module.moduleId);
        const isModuleExpanded = Boolean(expandedModules[moduleId]);

        return <div className="course-tree-group" key={moduleId}>
          <button className="course-tree-button course-tree-button-module" type="button" aria-expanded={isModuleExpanded} onClick={() => toggleModule(moduleId)}>
            <span className="course-tree-button-main">
              <span className="course-tree-chevron" aria-hidden="true">›</span>
              <span className="course-tree-copy">
                <strong>{module.title}</strong>
              </span>
            </span>
            <span className="course-tree-meta">{module.totalLessons} lessons</span>
          </button>

          {isModuleExpanded && <div className="course-tree-children course-tree-children-module">{module.lessons.map((lesson) => <div className="course-tree-lesson" key={lesson.lessonId}>
            <span className="course-tree-copy">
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

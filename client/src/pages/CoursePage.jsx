import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { ErrorMessage, LoadingSpinner } from '../components/Feedback.jsx';
import { ProgressBar } from '../components/ProgressBar.jsx';

export function CoursePage() {
  const { courseSlug } = useParams(); const [state, setState] = useState(null); const [error, setError] = useState(null);
  useEffect(() => { Promise.all([api(`/courses/${courseSlug}`), api('/progress')]).then(async ([courseData, progressData]) => { const lessons = await Promise.all(courseData.course.modules.map((module) => api(`/modules/${module._id}/lessons`).then((data) => [module._id, data.lessons]))); setState({ course: courseData.course, progress: progressData, lessons: Object.fromEntries(lessons) }); }).catch(setError); }, [courseSlug]);
  if (error) return <ErrorMessage error={error} />; if (!state) return <LoadingSpinner label="Loading the course path" />;
  const progressByModule = new Map(state.progress.modules.map((item) => [item.moduleId, item]));
  const completedLessonIds = new Set(state.progress.lessonProgress.filter((item) => item.status === 'COMPLETED').map((item) => item.lessonId));
  return <section className="course-page"><header className="course-header"><Link className="back-link" to="/">← Dashboard</Link><div className="eyebrow">{state.course.level} · {state.course.estimatedHours} hours</div><h1>{state.course.title}</h1><p>{state.course.description}</p><ProgressBar label="Course progress" value={state.progress.overall.percent} /></header><div className="module-list">{state.course.modules.map((module) => { const moduleProgress = progressByModule.get(module._id) || { percent: 0 }; const lessons = state.lessons[module._id] || []; return <section className="module-card" key={module._id}><div className="module-card-head"><span className="module-index">{String(module.order).padStart(2, '0')}</span><div><h2>{module.title}</h2><p>{module.description}</p></div><span className="module-status">{moduleProgress.percent === 100 ? 'Completed' : moduleProgress.percent ? `${moduleProgress.percent}%` : 'Not started'}</span></div><ol>{lessons.map((lesson) => <li key={lesson._id}><Link to={`/learn/${courseSlug}/lesson/${lesson._id}`}><span>{completedLessonIds.has(lesson._id) ? '✓' : lesson.type === 'QUIZ' ? 'Q' : '·'}</span>{lesson.title}<small>{lesson.estimatedMinutes} min</small></Link></li>)}</ol></section>; })}</div></section>;
}

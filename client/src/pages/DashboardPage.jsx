import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../features/auth/AuthContext.jsx';
import { api } from '../services/api.js';
import { ErrorMessage, LoadingSpinner } from '../components/Feedback.jsx';
import { CourseTree } from '../components/CourseTree.jsx';
import { SearchBar } from '../components/SearchBar.jsx';

export function DashboardPage() {
  const { user, ready } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [showAllPath, setShowAllPath] = useState(false);
  const [pathListOverflowing, setPathListOverflowing] = useState(false);
  const pathListRef = useRef(null);

  // Show the "Show more" toggle only when the clamped learning-path sidebar
  // actually clips content (measured after data loads and on resize).
  useEffect(() => {
    const list = pathListRef.current;
    if (!list || showAllPath) return;
    const measure = () => setPathListOverflowing(list.scrollHeight > list.clientHeight + 4);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [data, showAllPath]);

  useEffect(() => {
    if (!user) return;
    Promise.all([api('/courses'), api('/progress')]).then(([courseData, progressData]) => setData({ courses: courseData.courses, progress: progressData })).catch(setError);
  }, [user]);

  if (!ready) return <LoadingSpinner label="Opening Pathway" />;
  if (!user) return <section className="welcome"><div className="welcome-copy"><div className="eyebrow">Nine courses · One real project</div><h1>Learn by connecting every concept to a real application.</h1><p>Follow a calm, structured path from your first semantic HTML element to a deployed full-stack project — with the Hospital Management System as the running case study at every step.</p><div className="welcome-actions"><Link className="primary-button" to="/register">Start learning</Link><Link className="secondary-button" to="/case-study">Explore the case study</Link><Link className="text-button" to="/login">I have an account</Link></div></div><div className="path-preview"><span>YOUR PATH</span>{['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Django', 'REST APIs', 'SQL', 'Deploy'].map((item, index) => <div key={item}><b>{String(index + 1).padStart(2, '0')}</b>{item}</div>)}</div><div className="mobile-search"><SearchBar /></div></section>;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return <LoadingSpinner label="Loading your dashboard" />;

  const next = data.progress.nextLesson;
  const orderedCourses = [...data.courses].sort((left, right) => {
    const leftMilestone = left.milestone ?? Number.MAX_SAFE_INTEGER;
    const rightMilestone = right.milestone ?? Number.MAX_SAFE_INTEGER;
    return leftMilestone - rightMilestone;
  });
  const course = orderedCourses.find((candidate) => next && String(candidate._id) === String(next.courseId)) || orderedCourses[0];
  const groupedModules = orderedCourses.map((candidate) => ({ course: candidate, modules: data.progress.modules.filter((module) => String(module.courseId) === String(candidate._id)).sort((left, right) => left.order - right.order) })).filter((group) => group.modules.length > 0);

  return <section className="dashboard"><div className="dashboard-head"><div><div className="eyebrow">Welcome back, {user.name.split(' ')[0]}</div><h1>Keep the momentum gentle.</h1></div><Link className="text-link" to="/library">Your saved lessons →</Link></div><Link className="case-study-teaser" to="/case-study"><span className="eyebrow">Educational Case Study</span><h2>Hospital Management System</h2><p>See how every concept you learn builds a part of the same hospital system — from the HTML patient registration form to the SQL revenue report.</p><span className="text-link">Explore the case study →</span></Link><div className="continue-card"><div><span>Continue learning</span><h2>{next?.title || 'You completed this path'}</h2><p>{next ? 'Your next focused step is ready.' : 'Review a lesson or begin a new course when it is published.'}</p></div>{next && <Link className="primary-button" to={`/learn/${course.slug}/lesson/${next._id}`}>Continue</Link>}</div><div className="dashboard-grid"><section className="progress-card"><div className="section-heading"><div><span className="eyebrow">Progress</span><h2>{data.progress.overall.percent}% through the path</h2></div><span className="lesson-count">{data.progress.overall.completedLessons}/{data.progress.overall.totalLessons} lessons</span></div><CourseTree data={data.progress.modules} courses={orderedCourses} /></section><section className="path-card"><span className="eyebrow">Learning path</span><div className={`path-list-clamp${showAllPath ? ' path-list-expanded' : ''}`}><div className="path-list path-list-stacked" ref={pathListRef}>{groupedModules.map(({ course: groupCourse, modules }) => <section className="path-course-block" key={groupCourse._id}><header className="path-course-head"><strong className="dashboard-course-heading">{groupCourse.title}</strong>{groupCourse.milestoneTitle && <small>{groupCourse.milestoneTitle}</small>}</header><div className="path-course-modules">{modules.map((module) => <div className="path-module-row" key={module.moduleId}><span>{module.percent === 100 ? '✓' : module.completedLessons ? '→' : '·'}</span><div><strong>{module.title}</strong><small>{module.percent === 100 ? 'Completed' : module.completedLessons ? `${module.completedLessons} lessons complete` : 'Not started'}</small></div></div>)}</div></section>)}</div></div>{pathListOverflowing && <button className="path-show-more" type="button" aria-expanded={showAllPath} onClick={() => setShowAllPath((current) => !current)}>{showAllPath ? 'Show less' : 'Show more'}</button>}{course && <Link className="secondary-button full-width" to={`/learn/${course.slug}`}>View all modules</Link>}</section></div></section>;
}

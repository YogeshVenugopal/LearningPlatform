import { Link, useParams } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api.js';
import { ErrorMessage, LoadingSpinner } from '../components/Feedback.jsx';
import { LessonContent } from '../components/LessonContent.jsx';

export function LessonPage() {
  const { courseSlug, lessonId } = useParams();
  const [state, setState] = useState(null); const [error, setError] = useState(null); const [note, setNote] = useState(''); const [completed, setCompleted] = useState(false); const [notice, setNotice] = useState(null); const showNotice = (message, kind = 'success') => setNotice({ message, kind });
  useEffect(() => {
    let active = true;
    Promise.all([api(`/lessons/${lessonId}`), api(`/courses/${courseSlug}`), api('/progress')]).then(async ([lessonData, courseData, progressData]) => {
      const lists = await Promise.all(courseData.course.modules.map((module) => api(`/modules/${module._id}/lessons`).then((data) => ({ module, lessons: data.lessons }))));
      if (active) setState({ lesson: lessonData.lesson, course: courseData.course, lists, progress: progressData });
      api(`/progress/lessons/${lessonId}`, { method: 'POST', body: JSON.stringify({ status: 'IN_PROGRESS' }) }).catch(() => {});
    }).catch((nextError) => active && setError(nextError));
    return () => { active = false; };
  }, [courseSlug, lessonId]);
  const flatLessons = useMemo(() => state?.lists.flatMap((entry) => entry.lessons) || [], [state]);
  const completedLessonIds = useMemo(() => state ? new Set(state.progress.lessonProgress.filter((item) => item.status === 'COMPLETED').map((item) => item.lessonId)) : new Set(), [state]);
  const isCompleted = completed || completedLessonIds.has(lessonId);
  if (error) return <ErrorMessage error={error} />; if (!state) return <LoadingSpinner label="Preparing your lesson" />;
  const currentIndex = flatLessons.findIndex((item) => item._id === lessonId); const previous = flatLessons[currentIndex - 1]; const next = flatLessons[currentIndex + 1];
  async function complete() { try { await api(`/progress/lessons/${lessonId}`, { method: 'POST', body: JSON.stringify({ status: 'COMPLETED' }) }); setCompleted(true); showNotice('✓ Lesson completed — your progress is saved and the next content is ready to unlock.'); } catch (nextError) { showNotice(nextError.message, 'error'); } }
  async function bookmark() { try { await api('/bookmarks', { method: 'POST', body: JSON.stringify({ lessonId }) }); showNotice('Lesson saved to your library.'); } catch (nextError) { showNotice(nextError.message, 'error'); } }
  async function saveNote() { if (!note.trim()) return; try { await api('/notes', { method: 'POST', body: JSON.stringify({ lessonId, body: note }) }); setNote(''); showNotice('Note saved.'); } catch (nextError) { showNotice(nextError.message, 'error'); } }
  return <div className="lesson-layout"><aside className="lesson-sidebar"><Link className="back-link" to={`/learn/${courseSlug}`}>← Course outline</Link>{state.lists.map(({ module, lessons }) => <div className="sidebar-module" key={module._id}><strong>{module.title}</strong>{lessons.map((item) => <Link className={item._id === lessonId ? 'active' : ''} key={item._id} to={`/learn/${courseSlug}/lesson/${item._id}`}>{item._id === lessonId ? '→' : completedLessonIds.has(item._id) ? '✓' : '·'} {item.title}</Link>)}</div>)}</aside><div className="lesson-main"><LessonContent lesson={state.lesson} onRequirementSatisfied={(message) => showNotice(message)} /><section className="lesson-tools"><button className="secondary-button" onClick={bookmark}>Save lesson</button><button className={`primary-button ${isCompleted ? 'lesson-complete-button' : ''}`} onClick={complete} disabled={isCompleted}>{isCompleted ? '✓ Completed' : 'Mark complete'}</button>{notice && <p className={`notice ${notice.kind === 'error' ? 'notice-error' : ''}`} role={notice.kind === 'error' ? 'alert' : 'status'}>{notice.message}</p>}<label className="note-box"><span>Personal note</span><textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Capture the connection you want to remember…" /><button className="text-button" onClick={saveNote}>Save note</button></label></section><nav className="lesson-navigation"><div>{previous && <Link to={`/learn/${courseSlug}/lesson/${previous._id}`}>← <span>Previous</span>{previous.title}</Link>}</div><div>{next && <Link to={`/learn/${courseSlug}/lesson/${next._id}`}><span>Next</span>{next.title} →</Link>}</div></nav></div></div>;
}

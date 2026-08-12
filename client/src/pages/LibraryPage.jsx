import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { ErrorMessage, LoadingSpinner } from '../components/Feedback.jsx';

// A saved item's lesson can be deleted by a curriculum re-seed; the populated
// lessonId then comes back null. Rendering a link to a missing lesson would
// crash the page, so such items are shown without a link and can be removed.
function LessonLink({ item }) {
  const lesson = item.lessonId;
  if (!lesson) return <span className="library-item-missing">This lesson is no longer available</span>;
  return <Link to={`/learn/${item.courseSlug}/lesson/${lesson._id}`}>{lesson.title}</Link>;
}

export function LibraryPage() {
  const [state, setState] = useState(null); const [error, setError] = useState(null);
  const load = () => Promise.all([api('/bookmarks'), api('/notes')]).then(([bookmarks, notes]) => setState({ bookmarks: bookmarks.bookmarks, notes: notes.notes })).catch(setError);
  useEffect(() => { load(); }, []);
  async function removeBookmark(id) { await api(`/bookmarks/${id}`, { method: 'DELETE' }); load(); }
  async function removeNote(id) { await api(`/notes/${id}`, { method: 'DELETE' }); load(); }
  if (error) return <ErrorMessage error={error} />; if (!state) return <LoadingSpinner label="Opening your library" />;
  return <section className="library-page"><div className="eyebrow">Your library</div><h1>Keep the useful connections close.</h1><div className="library-grid"><section><h2>Saved lessons</h2>{state.bookmarks.length ? state.bookmarks.map((bookmark) => <article className="library-item" key={bookmark._id}><LessonLink item={bookmark} /><button className="library-remove" onClick={() => removeBookmark(bookmark._id)}>Remove</button></article>) : <p className="empty">Save a lesson from the learning workspace to return here later.</p>}</section><section><h2>Your notes</h2>{state.notes.length ? state.notes.map((note) => <article className="library-item note" key={note._id}><LessonLink item={note} /><p>{note.body}</p><button className="library-remove" onClick={() => removeNote(note._id)}>Delete</button></article>) : <p className="empty">Notes you write inside lessons will appear here.</p>}</section></div></section>;
}

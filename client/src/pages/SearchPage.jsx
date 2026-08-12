import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { SearchBar } from '../components/SearchBar.jsx';
import { ErrorMessage, LoadingSpinner } from '../components/Feedback.jsx';

export function SearchPage() {
  const [params] = useSearchParams(); const query = params.get('q') || ''; const [state, setState] = useState(null); const [error, setError] = useState(null);
  useEffect(() => { if (!query) { setState({ lessons: [] }); return; } api(`/search?q=${encodeURIComponent(query)}`).then(setState).catch(setError); }, [query]);
  return <section className="search-page"><div className="eyebrow">Course search</div><h1>Find the next concept.</h1><SearchBar />{error && <ErrorMessage error={error} />}{!state && <LoadingSpinner label="Searching lessons" />}{state && <div className="search-results"><p>{state.lessons.length} result{state.lessons.length === 1 ? '' : 's'} for “{query}”</p>{state.lessons.map((lesson) => <Link key={lesson._id} to={`/learn/${lesson.courseSlug}/lesson/${lesson._id}`}><span>{lesson.type}</span><div><h2>{lesson.title}</h2><p>{lesson.content.introduction}</p></div><small>{lesson.difficulty}</small></Link>)}</div>}</section>;
}

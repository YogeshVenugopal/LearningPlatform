import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function SearchBar({ compact = false }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  function submit(event) { event.preventDefault(); if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`); }
  return <form className={`search ${compact ? 'search-compact' : ''}`} onSubmit={submit}><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search concepts, like Flexbox or decorators" aria-label="Search lessons" /></form>;
}

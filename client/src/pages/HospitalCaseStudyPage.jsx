import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { ErrorMessage, LoadingSpinner } from '../components/Feedback.jsx';

// "Hospital Management System — Educational Case Study"
// The central practical project of the curriculum. Every course milestone
// builds one layer of this system. Clearly labelled as an educational case
// study so visitors never confuse it with a real hospital application.
export function HospitalCaseStudyPage() {
  const [docs, setDocs] = useState(null);
  const [error, setError] = useState(null);
  const [activeSlug, setActiveSlug] = useState('overview');

  useEffect(() => {
    let active = true;
    api('/case-studies')
      .then(async (data) => {
        const fullDocs = await Promise.all(data.caseStudies.map((doc) => api(`/case-studies/${doc.slug}`).then((result) => result.caseStudy)));
        if (active) setDocs(fullDocs);
      })
      .catch((nextError) => active && setError(nextError));
    return () => { active = false; };
  }, []);

  if (error) return <ErrorMessage error={error} />;
  if (!docs) return <LoadingSpinner label="Loading the Hospital Management System case study" />;

  const overview = docs.find((doc) => doc.slug === 'overview');
  const activeDoc = docs.find((doc) => doc.slug === activeSlug) || docs[0];
  const milestones = overview?.milestones || [];

  return (
    <section className="case-study-page">
      <header className="case-study-header">
        <span className="case-study-badge">Educational Case Study</span>
        <h1>Hospital Management System</h1>
        <p>{overview?.subtitle || 'The central practical project of the Pathway curriculum'}</p>
        <p className="case-study-note">{overview?.intro}</p>
      </header>

      {milestones.length > 0 && (
        <div className="milestone-track">
          <span className="eyebrow">Project milestones</span>
          <ol>
            {milestones.map((milestone) => (
              <li key={milestone.number}>
                <span className="milestone-number">{String(milestone.number).padStart(2, '0')}</span>
                <div>
                  <strong>{milestone.title}</strong>
                  <p>{milestone.description}</p>
                  <Link className="text-link" to={`/learn/${milestone.courseSlug}`}>Explore the course →</Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      <nav className="case-study-tabs" aria-label="Case study sections">
        {docs.map((doc) => (
          <button
            key={doc.slug}
            className={doc.slug === activeDoc.slug ? 'active' : ''}
            onClick={() => setActiveSlug(doc.slug)}
          >
            {doc.title}
          </button>
        ))}
      </nav>

      <article className="case-study-doc">
        <div className="case-study-doc-head">
          <span className="eyebrow">{activeDoc.badge}</span>
          <h2>{activeDoc.title}</h2>
          {activeDoc.subtitle && <p>{activeDoc.subtitle}</p>}
          {activeDoc.intro && <p className="case-study-note">{activeDoc.intro}</p>}
        </div>

        {activeDoc.sections.map((section) => (
          <section className="case-study-section" key={section.key}>
            <h3>{section.title}</h3>
            {section.body && <p>{section.body}</p>}
            {section.bullets?.length > 0 && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {section.tables?.map((table) => (
              <div className="data-table" key={table.title || table.headers?.join('-')}>
                {table.title && <h4>{table.title}</h4>}
                <div className="table-scroll">
                  <table>
                    <thead><tr>{table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
                    <tbody>{table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>
        ))}
      </article>
    </section>
  );
}

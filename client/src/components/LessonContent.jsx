import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { CodeExample } from './CodeExample.jsx';
import { CodeRecall } from './CodeRecall.jsx';
import { Quiz } from './Quiz.jsx';
import { ErrorMessage, LoadingSpinner } from './Feedback.jsx';
import './recall.css';

// Renders the full, consistent lesson structure used by every lesson:
// introduction → why it matters → objectives → explanation sections →
// simple example → hospital case-study example → key points → real-world use
// → common mistakes → best practices → challenge → summary, followed by the
// interactive recall and quiz activities.
export function LessonContent({ lesson, onRequirementSatisfied }) {
  const [recall, setRecall] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setRecall(null);
    setQuiz(null);
    setError(null);
    setLoading(true);
    Promise.allSettled([api(`/lessons/${lesson._id}/recall`), api(`/lessons/${lesson._id}/quiz`)]).then(([recallResult, quizResult]) => {
      if (!active) return;
      if (recallResult.status === 'fulfilled') setRecall(recallResult.value.recall);
      else if (recallResult.reason.code !== 'NOT_FOUND') setError(recallResult.reason);
      if (quizResult.status === 'fulfilled') setQuiz(quizResult.value.quiz);
      else if (quizResult.reason.code !== 'NOT_FOUND') setError(quizResult.reason);
      setLoading(false);
    });
    return () => { active = false; };
  }, [lesson._id]);

  async function submitRecall(answer) {
    return api(`/recalls/${recall._id}/submit`, { method: 'POST', body: JSON.stringify({ answer }) });
  }

  async function submitQuiz(answers) {
    const data = await api(`/quizzes/${quiz._id}/submit`, { method: 'POST', body: JSON.stringify({ answers }) });
    if (data.passed) onRequirementSatisfied('Quick quiz passed. You can now mark this lesson complete when you are ready.');
    return data;
  }

  const content = lesson.content || {};
  const sections = content.sections || [];
  const objectives = content.objectives || [];
  const keyPoints = content.keyPoints || [];
  const commonMistakes = content.commonMistakes || [];
  const bestPractices = content.bestPractices || [];

  return (
    <article className="lesson-content">
      <div className="lesson-kicker">{lesson.type.replace('_', ' ')} · {lesson.estimatedMinutes} min</div>
      <h1>{lesson.title}</h1>
      <p className="lesson-lede">{content.introduction}</p>

      <section className="lesson-block">
        <h2>Why this matters</h2>
        <p>{content.whyItMatters}</p>
      </section>

      {objectives.length > 0 && (
        <section className="lesson-block objectives-block">
          <h2>What you will learn</h2>
          <ul>{objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
        </section>
      )}

      {sections.map((section) => (
        <section className="lesson-block" key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}

      {lesson.code && (
        <section className="lesson-block">
          <h2>Example</h2>
          <CodeExample language={lesson.code.language} code={lesson.code.starter} />
        </section>
      )}

      {content.hospitalExample && (
        <section className="lesson-block hospital-example">
          <span className="hospital-badge">Hospital case study</span>
          <h2>{content.hospitalExample.title}</h2>
          <p>{content.hospitalExample.description}</p>
          {content.hospitalExample.code && <CodeExample language={content.hospitalExample.code.language} code={content.hospitalExample.code.starter} />}
          {content.hospitalExample.explanation && <p className="hospital-explanation">{content.hospitalExample.explanation}</p>}
        </section>
      )}

      {keyPoints.length > 0 && (
        <section className="key-points">
          <h2>Key points</h2>
          <ul>{keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
        </section>
      )}

      {content.realWorldUse && (
        <section className="real-world">
          <span>In a real application</span>
          <p>{content.realWorldUse}</p>
        </section>
      )}

      {commonMistakes.length > 0 && (
        <section className="lesson-block mistakes-block">
          <h2>Common mistakes</h2>
          {commonMistakes.map((item, index) => (
            <div className="mistake" key={index}>
              <p><strong>✗ {item.mistake}</strong></p>
              <p><strong>✓ Fix:</strong> {item.fix}</p>
            </div>
          ))}
        </section>
      )}

      {bestPractices.length > 0 && (
        <section className="lesson-block best-practices">
          <h2>Best practices</h2>
          <ul>{bestPractices.map((practice) => <li key={practice}>{practice}</li>)}</ul>
        </section>
      )}

      {content.challenge && (
        <section className="lesson-block challenge-block">
          <h2>Practical challenge</h2>
          <h3>{content.challenge.title}</h3>
          <p>{content.challenge.description}</p>
          {content.challenge.starter && <CodeExample language={lesson.code?.language || 'text'} code={content.challenge.starter} />}
        </section>
      )}

      {content.summary && (
        <section className="lesson-block summary-block">
          <h2>Summary</h2>
          <p>{content.summary}</p>
        </section>
      )}

      {error && <ErrorMessage error={error} />}
      {loading && <LoadingSpinner label="Preparing lesson checks" />}
      {recall && <CodeRecall recall={recall} onSubmit={submitRecall} onSatisfied={onRequirementSatisfied} />}
      {quiz && <Quiz quiz={quiz} onSubmit={submitQuiz} />}
    </article>
  );
}

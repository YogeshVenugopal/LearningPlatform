import { useState } from 'react';
import { ErrorMessage } from './Feedback.jsx';

export function Quiz({ quiz, onSubmit }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  function toggle(question, optionIndex) {
    setAnswers((current) => {
      const selected = current[question._id] || [];
      const next = question.type === 'MULTI_SELECT' ? (selected.includes(optionIndex) ? selected.filter((value) => value !== optionIndex) : [...selected, optionIndex]) : [optionIndex];
      return { ...current, [question._id]: next };
    });
  }
  async function submit() {
    setSubmitting(true); setSubmitError(null);
    try { setResult(await onSubmit(Object.entries(answers).map(([questionId, selected]) => ({ questionId, selected })))); }
    catch (error) { setSubmitError(error.message || 'Something went wrong. Please try again.'); }
    finally { setSubmitting(false); }
  }
  return <section className="assessment"><div className="eyebrow">Knowledge check</div><h2>{quiz.title}</h2>{quiz.questions.map((question, qIndex) => <div className="question" key={question._id}><p><strong>{qIndex + 1}.</strong> {question.prompt}</p>{question.options.map((option, index) => <label key={option} className="option"><input type={question.type === 'MULTI_SELECT' ? 'checkbox' : 'radio'} name={question._id} checked={(answers[question._id] || []).includes(index)} onChange={() => toggle(question, index)} disabled={Boolean(result)} />{option}</label>)}</div>)}
  {submitError && <ErrorMessage error={{ message: submitError }} />}
  {!result ? <button className="primary-button" onClick={submit} disabled={submitting || Object.keys(answers).length !== quiz.questions.length}>{submitting ? 'Checking…' : 'Check answers'}</button> : <><div className={`assessment-result ${result.passed ? 'passed' : ''}`}><strong>{result.passed ? '✓ Passed' : '✗ Keep going'} — {result.score}%</strong>{result.results.map((item, index) => <p key={item.questionId}>{index + 1}. {item.correct ? '✓ Correct.' : '✗ Review this one.'} {item.explanation}</p>)}</div>{!result.passed && <button className="secondary-button retry-button" onClick={() => { setResult(null); setSubmitError(null); }}>↻ Try again</button>}</>}</section>;
}

import { useState } from 'react';
import { ErrorMessage } from './Feedback.jsx';

const recallLabel = (type) => ({ FILL_BLANK: 'Complete the code', MULTIPLE_CHOICE: 'Check your understanding', CODE_SELECTION: 'Complete the code', CODE_ORDERING: 'Arrange the code', IDENTIFY_CONCEPT: 'Identify the concept' })[type] || 'Code recall';

export function CodeRecall({ recall, onSubmit, onSatisfied }) {
  const [answer, setAnswer] = useState('');
  const [ordered, setOrdered] = useState(recall.options);
  const [feedback, setFeedback] = useState(null);
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const isOrdering = recall.type === 'CODE_ORDERING';
  function move(index, direction) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= ordered.length) return;
    const next = [...ordered]; [next[index], next[nextIndex]] = [next[nextIndex], next[index]]; setOrdered(next); setFeedback(null); setSubmitError(null);
  }
  async function check() {
    setBusy(true); setSubmitError(null);
    try { setFeedback(await onSubmit(isOrdering ? ordered : answer)); }
    catch (error) { setSubmitError(error.message || 'Something went wrong. Please try again.'); }
    finally { setBusy(false); }
  }
  return <section className="recall"><div className="eyebrow">Code recall</div><h2>{recallLabel(recall.type)}</h2><p>{recall.question}</p><pre className="recall-code"><code>{recall.code}</code></pre>
    {isOrdering ? <div className="ordering-list">{ordered.map((line, index) => <div className="ordering-line" key={line}><code>{line}</code><span><button onClick={() => move(index, -1)} disabled={index === 0 || feedback?.correct} aria-label="Move line up">↑</button><button onClick={() => move(index, 1)} disabled={index === ordered.length - 1 || feedback?.correct} aria-label="Move line down">↓</button></span></div>)}</div> : <fieldset className="recall-options"><legend>Choose the correct answer</legend>{recall.options.map((option) => <label className="option" key={option}><input type="radio" name={`recall-${recall._id}`} checked={answer === option} onChange={() => { setAnswer(option); setFeedback(null); setSubmitError(null); }} disabled={feedback?.correct} /><code>{option}</code></label>)}</fieldset>}
    {submitError && <ErrorMessage error={{ message: submitError }} />}
    {!feedback?.correct ? <button className="primary-button" onClick={check} disabled={busy || (!isOrdering && !answer)}>{busy ? 'Checking…' : feedback ? 'Try again' : 'Check answer'}</button> : <button className="secondary-button" onClick={() => onSatisfied('Code recall complete. You can now mark this lesson complete when you are ready.')}>Continue</button>}
    {feedback && <div className={`assessment-result ${feedback.correct ? 'passed' : ''}`}><strong>{feedback.correct ? '✓ Correct' : 'Not quite.'}</strong><p><strong>Why?</strong> {feedback.explanation}</p>{!feedback.correct && <p>Choose another answer and try again. You are building recall, not racing for a perfect first attempt.</p>}</div>}
  </section>;
}

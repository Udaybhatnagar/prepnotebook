import { useEffect, useRef, useState } from 'react';
import { Bar, Icon } from '../../ui.jsx';

const PRACTICE_MINUTES = 25;

function readAnswers(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

function useAnswers(userId, trackId) {
  const key = `pn:tcs:${userId}:${trackId}`;
  const [answers, setAnswers] = useState(() => readAnswers(key));
  const record = (questionId, choice) => {
    const next = { ...answers, ...readAnswers(key), [questionId]: choice };
    setAnswers(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* In-session practice still works. */ }
  };
  return [answers, record];
}

function PracticeTimer() {
  const [deadline, setDeadline] = useState(null);
  const [seconds, setSeconds] = useState(PRACTICE_MINUTES * 60);
  useEffect(() => {
    if (!deadline) return undefined;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) setDeadline(null);
    };
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [deadline]);

  const start = () => {
    setSeconds(PRACTICE_MINUTES * 60);
    setDeadline(Date.now() + PRACTICE_MINUTES * 60_000);
  };
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  return (
    <div className="tcs-timer">
      <span role="timer" aria-label="Practice time remaining" className="mono">{time}</span>
      <button type="button" className="btn ghost" onClick={deadline ? () => setDeadline(null) : start}>
        {deadline ? 'Stop timer' : 'Start 25-minute timer'}
      </button>
      {seconds === 0 && <span className="small muted" role="status">Time is up</span>}
    </div>
  );
}

function QuestionContext({ context }) {
  if (!context) return null;
  if (!context.includes(' | ')) return <p className="tcs-passage">{context}</p>;
  const lines = context.split('\n');
  const [first, ...rows] = lines.map((line) => line.split(' | '));
  const caption = first.length === 1 ? first[0] : null;
  const heading = caption ? ['Period', 'Count'] : first;
  return (
    <div className="tcs-data">
      <table>
        {caption && <caption>{caption}</caption>}
        <thead><tr>{heading.map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map(([label, ...values]) => (
          <tr key={label}><th scope="row">{label}</th>{values.map((value, i) => <td key={i}>{value}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function Question({ item, saved, record, heading }) {
  const [choice, setChoice] = useState(saved || '');
  const [retrying, setRetrying] = useState(false);
  const checked = !!saved && !retrying;
  const correct = saved === item.answer;
  const feedback = useRef(null);
  const submitted = useRef(false);
  useEffect(() => {
    if (checked && submitted.current) {
      feedback.current?.focus();
      submitted.current = false;
    }
  }, [checked]);
  const submit = (event) => {
    event.preventDefault();
    if (!choice || checked) return;
    submitted.current = true;
    record(item.id, choice);
    setRetrying(false);
  };
  return (
    <form onSubmit={submit} className="tcs-question">
      <QuestionContext context={item.context} />
      <h2 id="tcs-question" tabIndex={-1} ref={heading}>{item.prompt}</h2>
      <fieldset aria-labelledby="tcs-question" className="tcs-options" disabled={checked}>
        {item.options.map((option, index) => {
          const state = checked && option === item.answer ? 'correct' : checked && option === saved ? 'incorrect' : '';
          return (
            <label key={option} className={`tcs-option ${state}`}>
              <input type="radio" name="answer" value={option} checked={(checked ? saved : choice) === option}
                onChange={() => setChoice(option)} />
              <span className="tcs-option-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </label>
          );
        })}
      </fieldset>
      {checked ? (
        <>
          <div className={`tcs-feedback ${correct ? 'correct' : 'incorrect'}`} role="status" tabIndex={-1} ref={feedback}>
            <strong>{correct ? 'Correct' : `Correct answer: ${item.answer}`}</strong>
            <p>{item.explanation}</p>
          </div>
          <button type="button" className="btn ghost" onClick={() => { setRetrying(true); setChoice(''); }}>
            Try again
          </button>
        </>
      ) : <button type="submit" className="btn" disabled={!choice}>Check answer</button>}
    </form>
  );
}

export default function Practice({ track, userId }) {
  const [answers, record] = useAnswers(userId, track.id);
  const topics = [...new Set(track.items.map((item) => item.topic))];
  const [topic, setTopic] = useState('');
  const [showControls, setShowControls] = useState(false);
  const [position, setPosition] = useState(() => Math.max(0, track.items.findIndex((item) => !answers[item.id])));
  const items = topic ? track.items.filter((item) => item.topic === topic) : track.items;
  const item = items[position];
  const attempted = track.items.filter((question) => question.options.includes(answers[question.id])).length;
  const correct = track.items.filter((question) => answers[question.id] === question.answer).length;
  const heading = useRef(null);
  const focusQuestion = useRef(false);
  const goTo = (index) => {
    if (index === position) return;
    focusQuestion.current = true;
    setPosition(index);
  };
  useEffect(() => {
    if (!focusQuestion.current) return;
    heading.current?.focus();
    focusQuestion.current = false;
  }, [item.id]);

  return (
    <div className="tcs-practice">
      <aside className="card tcs-controls" aria-label="Practice controls">
        <div className="tcs-control-heading">
          <h2>Practice progress</h2>
          <button type="button" className="btn ghost tcs-control-toggle" aria-expanded={showControls} aria-controls="tcs-control-options"
            onClick={() => setShowControls(!showControls)}>Options <Icon name="chevron" size={14} /></button>
        </div>
        <div className="tcs-progress"><span>{attempted} of {track.items.length} answered</span><span>{correct} correct</span></div>
        <Bar value={attempted} total={track.items.length} />
        <div id="tcs-control-options" className={`tcs-control-options ${showControls ? 'open' : ''}`}>
          <label className="tcs-topic">Topic
            <select value={topic} onChange={(event) => { setTopic(event.target.value); setPosition(0); }}>
              <option value="">All topics</option>
              {topics.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <PracticeTimer />
          <details className="tcs-jump">
            <summary>Jump to a question</summary>
            <div className="tcs-question-grid">
              {items.map((question, index) => {
                const mark = answers[question.id];
                const state = mark === question.answer ? 'correct' : mark ? 'incorrect' : '';
                return (
                  <button key={question.id} type="button" className={state} onClick={() => goTo(index)}
                    aria-current={index === position ? 'step' : undefined}
                    aria-label={`Question ${index + 1}${state ? ', ' + state : ''}`}>{index + 1}</button>
                );
              })}
            </div>
          </details>
        </div>
      </aside>
      <section className="card tcs-question-card" aria-labelledby="tcs-question">
        <div className="tcs-question-meta"><span className="chip">{item.topic}</span><span>Question {position + 1} of {items.length}</span></div>
        <Question key={item.id} item={item} saved={answers[item.id]} record={record} heading={heading} />
        <nav aria-label="Practice question navigation" className="tcs-question-nav">
          <button type="button" className="btn ghost" disabled={position === 0} onClick={() => goTo(position - 1)}>Previous</button>
          {position + 1 < items.length
            ? <button type="button" className="btn ghost" onClick={() => goTo(position + 1)}>Next question <Icon name="arrow" /></button>
            : <button type="button" className="btn ghost" disabled={position === 0} onClick={() => goTo(0)}>Back to first question</button>}
        </nav>
      </section>
    </div>
  );
}

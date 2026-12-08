'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import questionBank from '../data/questions.json';

const topics = ['All topics', ...Array.from(new Set(questionBank.map(q => q.category)))];
const letters = ['A', 'B', 'C', 'D'];
const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

export default function Home() {
  const [count, setCount] = useState('25');
  const [duration, setDuration] = useState('30');
  const [topic, setTopic] = useState('All topics');
  const [mode, setMode] = useState('practice');
  const [stage, setStage] = useState('setup');
  const [quiz, setQuiz] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState([]);
  const [remaining, setRemaining] = useState(0);
  const [showSubmit, setShowSubmit] = useState(false);

  const available = useMemo(() => topic === 'All topics' ? questionBank : questionBank.filter(q => q.category === topic), [topic]);
  const selected = quiz[current];
  const selectedAnswer = selected ? answers[selected.id] : undefined;
  const completed = Object.keys(answers).length;
  const correct = quiz.filter(q => answers[q.id] === q.answer).length;
  const skipped = quiz.length - completed;
  const percentage = quiz.length ? Math.round(correct / quiz.length * 100) : 0;

  const finish = useCallback(() => { setStage('results'); setShowSubmit(false); }, []);

  useEffect(() => {
    if (stage !== 'quiz' || duration === 'none') return;
    if (remaining <= 0) { finish(); return; }
    const timer = setInterval(() => setRemaining(v => v - 1), 1000);
    return () => clearInterval(timer);
  }, [stage, remaining, duration, finish]);

  const startQuiz = () => {
    const chosen = shuffle(available).slice(0, count === 'all' ? available.length : Math.min(Number(count), available.length));
    setQuiz(chosen); setCurrent(0); setAnswers({}); setMarked([]);
    setRemaining(duration === 'none' ? 0 : Number(duration) * 60);
    setShowSubmit(false); setStage('quiz');
  };

  const choose = (optionIndex) => {
    if (!selected || (mode === 'exam' && stage !== 'quiz')) return;
    setAnswers(prev => ({ ...prev, [selected.id]: optionIndex }));
  };
  const toggleMark = () => setMarked(prev => prev.includes(selected.id) ? prev.filter(id => id !== selected.id) : [...prev, selected.id]);
  const goTo = (index) => setCurrent(Math.max(0, Math.min(quiz.length - 1, index)));
  const restart = () => { setStage('setup'); setAnswers({}); setQuiz([]); setCurrent(0); };

  return (
    <main className="shell">
      <header className="topbar"><a className="brand" href="#"><span className="brand-icon">✳</span> Practice Lab</a><span className="top-note">AI ENGINEERING PREPARATION</span></header>
      <section className="hero">
        <div className="eyebrow"><span className="pulse"/> PRACTICE • LEARN • IMPROVE</div>
        <h1>AI Engineering<br/><span>Assessment Quiz</span></h1>
        <p className="intro">Build confidence across the core skills expected of an AI Engineer. Choose your topics, set your pace, and test what you know.</p>
      </section>

      {stage === 'setup' && <section className="setup-card">
        <div className="section-heading"><div><div className="eyebrow muted">YOUR PRACTICE SESSION</div><h2>Set up your practice test</h2></div><span className="bank-count">{questionBank.length} questions</span></div>
        <div className="settings-grid">
          <label>Number of questions<select value={count} onChange={e => setCount(e.target.value)}><option value="10">10 questions</option><option value="25">25 questions</option><option value="50">50 questions</option><option value="100">100 questions</option><option value="all">All available questions ({available.length})</option></select></label>
          <label>Time limit<select value={duration} onChange={e => setDuration(e.target.value)}><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">60 minutes</option><option value="none">No time limit</option></select></label>
          <label>Choose a topic<select value={topic} onChange={e => setTopic(e.target.value)}>{topics.map(t => <option key={t}>{t}</option>)}</select></label>
          <label>Quiz mode<select value={mode} onChange={e => setMode(e.target.value)}><option value="practice">Practice mode — explanations as you go</option><option value="exam">Exam mode — results at the end</option></select></label>
        </div>
        <div className="stats-row"><div><strong>{available.length}</strong><span>Available questions</span></div><div><strong>{topic === 'All topics' ? 7 : 1}</strong><span>Technical areas</span></div><div><strong>80%</strong><span>Suggested target</span></div></div>
        <div className="tip"><span className="tip-icon">✦</span><p><b>Suggested simulation:</b> 25 questions in 30 minutes. Aim for 80% or higher to build a safety margin. This is a personal practice target, not an official assessment cutoff.</p></div>
        <button className="primary start" onClick={startQuiz}>Start quiz <span>→</span></button>
        <p className="fine-print">Original practice questions from your uploaded preparation document. Not official or leaked assessment questions.</p>
      </section>}

      {stage === 'quiz' && selected && <section className="quiz-layout">
        <div className="quiz-topline"><div><span className="eyebrow muted">{selected.category}</span><h2>Question {current + 1} <span className="of">/ {quiz.length}</span></h2></div><div className={`timer ${remaining < 120 && duration !== 'none' ? 'urgent' : ''}`}><span>◷</span> {duration === 'none' ? 'Untimed' : formatTime(remaining)}</div></div>
        <div className="progress-track"><div style={{width: `${((current + 1) / quiz.length) * 100}%`}}/></div>
        <div className="question-card">
          <div className="question-meta"><span>{selected.category}</span><button className={`mark-btn ${marked.includes(selected.id) ? 'marked' : ''}`} onClick={toggleMark}>{marked.includes(selected.id) ? '★ Marked for review' : '☆ Mark for review'}</button></div>
          <h3>{selected.question}</h3>
          <div className="options">{selected.options.map((option, i) => {
            const isChosen = selectedAnswer === i;
            const reveal = mode === 'practice' && selectedAnswer !== undefined;
            const isCorrect = selected.answer === i;
            return <button key={i} className={`option ${isChosen ? 'chosen' : ''} ${reveal && isCorrect ? 'correct' : ''} ${reveal && isChosen && !isCorrect ? 'wrong' : ''}`} onClick={() => choose(i)} disabled={reveal}>
              <span className="option-letter">{letters[i]}</span><span className="option-text">{option}</span>{reveal && isCorrect && <span className="option-status">✓</span>}{reveal && isChosen && !isCorrect && <span className="option-status">✕</span>}
            </button>;
          })}</div>
          {mode === 'practice' && selectedAnswer !== undefined && <div className={`explanation ${selectedAnswer === selected.answer ? 'good' : 'needs-work'}`}><b>{selectedAnswer === selected.answer ? 'Correct answer!' : `Not quite. Correct answer: ${letters[selected.answer]}.`}</b><p>{selected.explanation}</p></div>}
          <div className="question-footer"><span>{completed} of {quiz.length} answered{marked.length ? ` · ${marked.length} marked` : ''}</span><div className="nav-buttons"><button className="secondary" onClick={() => goTo(current - 1)} disabled={current === 0}>← Previous</button>{current < quiz.length - 1 ? <button className="primary" onClick={() => goTo(current + 1)}>Next question →</button> : <button className="primary" onClick={() => setShowSubmit(true)}>Finish quiz</button>}</div></div>
        </div>
        <div className="question-nav"><div className="nav-head"><b>Question navigator</b><span>Tap a number to jump</span></div><div className="number-grid">{quiz.map((q, i) => <button key={q.id} onClick={() => goTo(i)} className={`${i === current ? 'active' : ''} ${answers[q.id] !== undefined ? 'answered' : ''} ${marked.includes(q.id) ? 'flagged' : ''}`}>{i + 1}</button>)}</div><div className="legend"><span><i className="dot answered-dot"/> Answered</span><span><i className="dot"/> Not answered</span><span><i className="dot flagged-dot"/> Review</span></div></div>
      </section>}

      {showSubmit && <div className="modal-backdrop"><div className="modal"><div className="eyebrow muted">SUBMIT ASSESSMENT</div><h2>Ready to finish?</h2><p>You have answered <b>{completed} of {quiz.length}</b> questions. {skipped ? `${skipped} question${skipped === 1 ? '' : 's'} will be marked as skipped.` : 'You have answered every question.'}</p><div className="modal-actions"><button className="secondary" onClick={() => setShowSubmit(false)}>Continue quiz</button><button className="primary" onClick={finish}>Submit answers</button></div></div></div>}

      {stage === 'results' && <section className="results-card">
        <div className="result-head"><div className="eyebrow muted">YOUR PRACTICE RESULT</div><h2>Assessment complete</h2><p>Here’s how you performed. Review every answer to identify what to practise next.</p></div>
        <div className="score-panel"><div className="score-ring" style={{'--score': `${percentage}%`}}><div><strong>{percentage}%</strong><span>Score</span></div></div><div className="score-stats"><div><strong>{correct}</strong><span>Correct answers</span></div><div><strong>{quiz.length - correct - skipped}</strong><span>Incorrect answers</span></div><div><strong>{skipped}</strong><span>Skipped</span></div><div><strong>{percentage}%</strong><span>Accuracy</span></div></div></div>
        <div className="result-actions"><button className="primary" onClick={restart}>Create another test ↗</button><button className="secondary" onClick={() => { setStage('review'); }}>Review all answers</button></div>
        <div className="topic-breakdown"><h3>Performance by topic</h3>{Array.from(new Set(quiz.map(q => q.category))).map(cat => {const subset=quiz.filter(q=>q.category===cat);const n=subset.filter(q=>answers[q.id]===q.answer).length;return <div className="topic-row" key={cat}><div><span>{cat}</span><b>{n}/{subset.length}</b></div><div className="mini-track"><i style={{width:`${subset.length ? n/subset.length*100 : 0}%`}}/></div></div>})}</div>
        <div className="review-list"><h3>Answer review</h3>{quiz.map((q,i)=>{const a=answers[q.id];const ok=a===q.answer;return <article className="review-item" key={q.id}><div className="review-qhead"><span>QUESTION {i+1} · {q.category}</span><b className={a===undefined?'skipped':ok?'right':'incorrect'}>{a===undefined?'Skipped':ok?'Correct':'Incorrect'}</b></div><h4>{q.question}</h4><p className="your-answer">Your answer: <b>{a===undefined?'Not answered':`${letters[a]}. ${q.options[a]}`}</b></p><p className="correct-answer">Correct answer: <b>{letters[q.answer]}. {q.options[q.answer]}</b></p><p className="review-explanation">{q.explanation}</p></article>})}</div>
      </section>}

      {stage === 'review' && <section className="results-card"><div className="result-head"><div className="eyebrow muted">ANSWER REVIEW</div><h2>Review your answers</h2><p>Correct answers, your selections, and explanations from the assessment.</p></div><div className="review-list">{quiz.map((q,i)=>{const a=answers[q.id];const ok=a===q.answer;return <article className="review-item" key={q.id}><div className="review-qhead"><span>QUESTION {i+1} · {q.category}</span><b className={a===undefined?'skipped':ok?'right':'incorrect'}>{a===undefined?'Skipped':ok?'Correct':'Incorrect'}</b></div><h4>{q.question}</h4><p className="your-answer">Your answer: <b>{a===undefined?'Not answered':`${letters[a]}. ${q.options[a]}`}</b></p><p className="correct-answer">Correct answer: <b>{letters[q.answer]}. {q.options[q.answer]}</b></p><p className="review-explanation">{q.explanation}</p></article>})}</div><button className="primary" onClick={restart}>Create another test ↗</button></section>}
      <footer className="footer"><span>AI Engineering Practice Lab</span><span>Study with purpose. Build with confidence.</span></footer>
    </main>
  );
}

import React, { useState } from 'react';
import { Award, Brain, RotateCcw } from 'lucide-react';
import { DemoBadge, EmptyState, LoadingButton, PageHeading, ToolHeader } from '../components/Common.jsx';

const templates = [
  (topic) => ({ question: `Which is the best first step when learning about ${topic}?`, options: [`Understand its core definition and purpose`, 'Memorize every detail without context', 'Skip the basic concepts', 'Study only the topic title'], answer: 0, explanation: `A clear definition and purpose give you a foundation for understanding ${topic}.` }),
  (topic) => ({ question: `What is a useful way to deepen your understanding of ${topic}?`, options: ['Avoid asking questions', 'Connect the main ideas to examples', 'Read only the headings', 'Study without taking breaks'], answer: 1, explanation: `Connecting ideas to examples helps make abstract concepts easier to understand and recall.` }),
  (topic) => ({ question: `After reviewing ${topic}, how can you check what you remember?`, options: ['Read the same page repeatedly', 'Look at the answer key first', 'Explain the main ideas from memory', 'Skip reviewing the topic'], answer: 2, explanation: `Active recall—retrieving ideas from memory—helps you check what you truly understand.` }),
  (topic) => ({ question: `If part of ${topic} is confusing, what should you do?`, options: ['Ignore the confusing part', 'Break it into smaller steps and ask why', 'Memorize it without understanding', 'Move on without reviewing'], answer: 1, explanation: `Breaking a confusing idea into smaller steps can reveal exactly where you need more practice.` }),
  (topic) => ({ question: `Which is a good way to revise ${topic} over time?`, options: ['Review it once only', 'Wait until the last minute', 'Avoid practice questions', 'Use short, spaced review sessions'], answer: 3, explanation: `Spaced review gives you repeated chances to recall and strengthen your understanding of ${topic}.` }),
];

export default function Quiz({ onActivity }) {
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const generate = async (event) => {
    event.preventDefault();
    if (!topic.trim()) { setError('Please enter a subject or topic first.'); return; }
    setLoading(true); setError(''); setSubmitted(false); setAnswers({});
    await new Promise((resolve) => setTimeout(resolve, 650));
    setQuiz({ topic: topic.trim(), questions: templates.map((template) => template(topic.trim())) });
    setLoading(false); onActivity('Quiz', topic.trim());
  };
  const submit = () => {
    if (Object.keys(answers).length !== 5) { setError('Please answer all five questions before submitting.'); return; }
    setError(''); setSubmitted(true);
    const score = quiz.questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
    onActivity('Quiz', quiz.topic, { score: `${score}/5`, percent: score * 20 });
  };
  const score = quiz ? quiz.questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0) : 0;
  return (
    <div className="page-content">
      <PageHeading eyebrow="PRACTICE MAKES PROGRESS" title="Quiz Generator" description="A quick set of questions to help you check your understanding."><DemoBadge /></PageHeading>
      <div className="tool-layout quiz-layout">
        <section className="panel tool-form-panel">
          <ToolHeader icon={Brain} title="Build a practice quiz" description="Enter a subject or topic to begin." />
          <form onSubmit={generate} className="stack-form">
            <label>Subject or topic<input value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="e.g. Photosynthesis" maxLength={100} /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <LoadingButton loading={loading} type="submit">Generate 5 questions</LoadingButton>
          </form>
          <div className="quiz-meta"><span>5 questions</span><span>4 choices each</span><span>Instant feedback</span></div>
          <p className="demo-caption">Demo quiz mode: questions practice general study strategies using your topic. They are not factual subject exams.</p>
          {submitted && <div className="score-card"><div className="score-icon"><Award size={21} /></div><div><span>Your score</span><strong>{score} <small>/ 5</small></strong><p>{score === 5 ? 'Fantastic work — you nailed it!' : score >= 3 ? 'Nice effort. Review the explanations below.' : 'Keep practicing. Every review helps!'}</p></div></div>}
          {submitted && <button className="button button-secondary retake-button" onClick={() => { setSubmitted(false); setAnswers({}); setError(''); }}><RotateCcw size={15} /> Try again</button>}
        </section>
        <section className="panel quiz-result-panel">
          {quiz ? <div className="question-list">
            <div className="result-topline"><span className="result-kicker">PRACTICE QUIZ</span><span className="question-topic">{quiz.topic}</span></div>
            {quiz.questions.map((question, index) => <article className={`question-card ${submitted ? answers[index] === question.answer ? 'correct' : 'incorrect' : ''}`} key={question.question}>
              <span className="question-number">QUESTION {String(index + 1).padStart(2, '0')}</span><h3>{question.question}</h3>
              <div className="option-list">{question.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === question.answer;
                const selected = answers[index] === optionIndex;
                return <button key={option} disabled={submitted} className={`option-button ${selected ? 'selected' : ''} ${submitted && isCorrect ? 'right-answer' : ''} ${submitted && selected && !isCorrect ? 'wrong-answer' : ''}`} onClick={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))}>
                  <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>{submitted && isCorrect && <span className="answer-mark">✓</span>}
                </button>;
              })}</div>
              {submitted && <p className="explanation"><strong>{answers[index] === question.answer ? 'Correct!' : 'Not quite.'}</strong> {question.explanation}</p>}
            </article>)}
            {!submitted && <button className="button button-primary submit-quiz" onClick={submit}>Submit answers <Award size={16} /></button>}
          </div> : <EmptyState icon={Brain} title="Ready for a quick challenge?">Generate a quiz to see five multiple-choice questions right here.</EmptyState>}
        </section>
      </div>
    </div>
  );
}

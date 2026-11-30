import React, { useState } from 'react';
import { BookOpenCheck, Mic2 } from 'lucide-react';
import { CopyButton, DemoBadge, EmptyState, LoadingButton, PageHeading, ToolHeader } from '../components/Common.jsx';

function makeQuestions(topic) {
  return [
    [`What is ${topic}?`, `${topic} is a subject area or concept that helps explain important ideas and applications in its field.`],
    [`Why is ${topic} important?`, `It helps build understanding of the key principles and practical ideas connected to ${topic}.`],
    [`What are the main ideas in ${topic}?`, `Focus on the definition, key principles, important terms, and how they relate to each other.`],
    [`How would you explain ${topic} in simple terms?`, `Start with its basic meaning, then describe its purpose and give a straightforward example.`],
    [`Where can ${topic} be applied?`, `Its applications depend on the subject; look for practical examples in coursework, labs, or everyday situations.`],
    [`What is one key term related to ${topic}?`, `Begin with the central vocabulary used in your course materials, and be ready to define it clearly.`],
    [`How do you study ${topic} effectively?`, `Break it into smaller parts, connect ideas to examples, and use active recall to check understanding.`],
    [`What is a common challenge when learning ${topic}?`, `A common challenge is learning terms without seeing how the underlying ideas connect.`],
    [`How could you demonstrate your understanding of ${topic}?`, `Explain the main concept in your own words and support it with a relevant example or application.`],
    [`What should you review before a practical viva on ${topic}?`, `Revise core definitions, principles, procedures, safety guidance if relevant, and examples from your own lab notes.`],
  ].map(([question, answer]) => ({ question, answer }));
}

export default function Viva({ onActivity }) {
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const generate = async (event) => {
    event.preventDefault();
    if (!topic.trim()) { setError('Please enter a subject or topic first.'); return; }
    setLoading(true); setError(''); setQuestions(null);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setQuestions(makeQuestions(topic.trim())); setLoading(false); onActivity('Viva', topic.trim());
  };
  const copyText = () => questions?.map((item, index) => `${index + 1}. ${item.question}\n${item.answer}`).join('\n\n') || '';
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setError('Could not access the clipboard. Please select and copy the questions manually.'); }
  };
  return (
    <div className="page-content">
      <PageHeading eyebrow="SAY IT WITH CONFIDENCE" title="Viva Preparation" description="Practice answering common questions in your own words."><DemoBadge /></PageHeading>
      <div className="tool-layout viva-layout">
        <section className="panel tool-form-panel">
          <ToolHeader icon={Mic2} title="Get viva-ready" description="Choose a topic for your practice set." />
          <form onSubmit={generate} className="stack-form">
            <label>Subject or topic<input value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="e.g. Titration experiment" maxLength={100} /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <LoadingButton loading={loading} type="submit">Generate 10 questions</LoadingButton>
          </form>
          <div className="viva-note"><BookOpenCheck size={18} /><p><strong>Practice out loud</strong> Use the short answers as a starting point, then expand with examples from your class.</p></div>
          <p className="demo-caption">Demo mode answers are general prompts, not authoritative subject-specific guidance. Check lab procedures with your instructor.</p>
        </section>
        <section className="panel result-panel viva-result-panel">
          {questions ? <div className="viva-result">
            <div className="result-topline"><div><span className="result-kicker">PRACTICE SET</span><h2>{topic}</h2></div><CopyButton text={copyText()} copied={copied} onCopy={copy} /></div>
            <div className="viva-question-list">{questions.map((item, index) => <article className="viva-question" key={item.question}><span className="viva-number">{String(index + 1).padStart(2, '0')}</span><div><h3>{item.question}</h3><p>{item.answer}</p></div></article>)}</div>
          </div> : <EmptyState icon={Mic2} title="Your viva set will appear here">Generate ten practice questions with short, student-friendly answers.</EmptyState>}
        </section>
      </div>
    </div>
  );
}

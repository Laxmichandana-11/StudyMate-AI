import React, { useState } from 'react';
import { BookOpen, FileText } from 'lucide-react';
import { CopyButton, DemoBadge, EmptyState, LoadingButton, PageHeading, ToolHeader } from '../components/Common.jsx';

function makeNotes(subject, topic) {
  return {
    subject, topic,
    introduction: `${topic} is an important area of ${subject}. To understand it clearly, begin with its core definition, then look at how its key ideas connect and where they are used.`,
    points: [
      `Start with the meaning and purpose of ${topic}.`,
      `Identify the main principles, terms, and steps associated with ${topic}.`,
      `Connect each principle to a practical example from ${subject}.`,
      `Review how ${topic} relates to the broader ideas in ${subject}.`,
      `Check your understanding by explaining the topic in your own words.`,
    ],
    summary: `${topic} becomes easier to remember when you understand its key principles, connect them to examples in ${subject}, and practice explaining the ideas without looking at your notes.`,
    keywords: [topic, subject, 'key principles', 'application', 'revision'],
  };
}

export default function Notes({ onActivity }) {
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const generate = async (event) => {
    event.preventDefault();
    if (!subject.trim() || !topic.trim()) { setError('Please enter both a subject and a topic.'); return; }
    setLoading(true); setError(''); setNotes(null);
    await new Promise((resolve) => setTimeout(resolve, 650));
    const result = makeNotes(subject.trim(), topic.trim());
    setNotes(result); setLoading(false); onActivity('Notes', result.topic);
  };
  const toText = () => notes && `${notes.subject} · ${notes.topic}\n\nOVERVIEW\n${notes.introduction}\n\nKEY POINTS\n${notes.points.map((point) => `• ${point}`).join('\n')}\n\nSUMMARY\n${notes.summary}\n\nKEYWORDS\n${notes.keywords.join(', ')}`;
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setError('Could not access the clipboard. Please select and copy the notes manually.'); }
  };
  return (
    <div className="page-content">
      <PageHeading eyebrow="LEARN IT, YOUR WAY" title="Smart Notes" description="Turn a topic into clear, organized notes you can revise anytime."><DemoBadge /></PageHeading>
      <div className="tool-layout">
        <section className="panel tool-form-panel">
          <ToolHeader icon={FileText} title="Create your notes" description="Tell us what you're studying." />
          <form onSubmit={generate} className="stack-form">
            <label>Subject<input value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="e.g. Biology" maxLength={70} /></label>
            <label>Topic<input value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="e.g. Cell division" maxLength={100} /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <LoadingButton loading={loading} type="submit">Generate notes</LoadingButton>
          </form>
          <div className="tip-box"><span>✦</span><p><strong>Study tip</strong> Try a specific topic for notes that are easier to scan and remember.</p></div>
          <p className="demo-caption">Demo mode creates a structured study outline locally. Verify subject-specific details with your course materials.</p>
        </section>
        <section className="panel result-panel">
          {notes ? <div className="notes-result">
            <div className="result-topline"><span className="result-kicker">{notes.subject} / STUDY NOTES</span><CopyButton text={toText()} copied={copied} onCopy={copy} /></div>
            <h2>{notes.topic}</h2><h3>Overview</h3><p>{notes.introduction}</p>
            <h3>Key points</h3><ul>{notes.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <div className="summary-box"><h3>In a nutshell</h3><p>{notes.summary}</p></div>
            <h3>Key words</h3><div className="keyword-list">{notes.keywords.map((word) => <span key={word}>{word}</span>)}</div>
          </div> : <EmptyState icon={BookOpen} title="Your notes will appear here">Enter a subject and topic to create a handy study outline.</EmptyState>}
        </section>
      </div>
    </div>
  );
}

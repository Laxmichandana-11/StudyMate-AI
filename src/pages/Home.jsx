import React from 'react';
import { ArrowRight, BookOpen, Brain, MessageCircle, Mic2, Sparkles, Target, TrendingUp } from 'lucide-react';
import { ActivityList, DemoBadge } from '../components/Common.jsx';

const modules = [
  { id: 'chat', title: 'AI Study Chat', description: 'Ask questions and get clear, helpful explanations.', icon: MessageCircle, color: 'violet', action: 'Start chatting', count: '01' },
  { id: 'notes', title: 'Smart Notes', description: 'Turn any topic into organized, easy-to-revise notes.', icon: BookOpen, color: 'blue', action: 'Create notes', count: '02' },
  { id: 'quiz', title: 'Quiz Generator', description: 'Test your knowledge with a quick practice quiz.', icon: Brain, color: 'peach', action: 'Take a quiz', count: '03' },
  { id: 'viva', title: 'Viva Prep', description: 'Practice the questions you might hear in your practical.', icon: Mic2, color: 'green', action: 'Prepare now', count: '04' },
];

export default function Home({ navigate, activities, quizScores }) {
  const average = quizScores.length
    ? Math.round(quizScores.reduce((total, item) => total + item.percent, 0) / quizScores.length)
    : null;
  return (
    <div className="page-content home-page">
      <div className="welcome-strip">
        <div className="welcome-copy">
          <span className="eyebrow">MONDAY, LET'S MAKE IT COUNT</span>
          <h1>Your Personal AI<br />Learning Assistant</h1>
          <p>Small steps every day add up to big things.</p>
          <button className="button button-white" onClick={() => navigate('chat')}>Ask StudyMate <ArrowRight size={16} /></button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-book"><BookOpen size={54} strokeWidth={1.3} /></div>
          <span className="art-sparkle sparkle-one">✦</span><span className="art-sparkle sparkle-two">✧</span>
          <span className="art-caption">learn at your own pace</span>
        </div>
      </div>

      <div className="section-title-row">
        <div><span className="eyebrow">YOUR STUDY SPACE</span><h2>What would you like to do?</h2></div>
        <DemoBadge />
      </div>
      <div className="module-grid">
        {modules.map(({ id, title, description, icon: Icon, color, action, count }) => (
          <button className="module-card" key={id} onClick={() => navigate(id)}>
            <div className={`module-icon ${color}`}><Icon size={20} /></div>
            <span className="module-count">{count}</span>
            <h3>{title}</h3><p>{description}</p>
            <span className="module-action">{action}<ArrowRight size={15} /></span>
          </button>
        ))}
      </div>

      <div className="bottom-grid">
        <section className="panel activity-panel">
          <div className="panel-heading"><div><span className="eyebrow">YOUR JOURNEY</span><h2>Recent activity</h2></div><TrendingUp size={19} className="heading-icon" /></div>
          <ActivityList activities={activities.slice(0, 4)} />
        </section>
        <section className="panel progress-panel">
          <div className="panel-heading"><div><span className="eyebrow">KEEP IT UP</span><h2>Your progress</h2></div><Target size={19} className="heading-icon" /></div>
          <div className="progress-stats">
            <div><strong>{activities.length}</strong><span>Study sessions</span></div>
            <div><strong>{quizScores.length}</strong><span>Quizzes taken</span></div>
          </div>
          <div className="average-card">
            <div className="average-ring">{average === null ? '—' : `${average}%`}</div>
            <div><strong>{average === null ? 'Your score awaits' : 'Average quiz score'}</strong><span>{average === null ? 'Take a quiz to get started' : 'Keep practicing to improve!'}</span></div>
          </div>
          <div className="progress-track"><span style={{ width: `${average || 0}%` }} /></div>
        </section>
      </div>
      <footer className="page-footer"><Sparkles size={14} /> Made for curious minds. Keep learning, one question at a time.</footer>
    </div>
  );
}

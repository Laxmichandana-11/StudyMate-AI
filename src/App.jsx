import React, { useEffect, useState } from 'react';
import { BookOpen, Brain, ChevronLeft, Home as HomeIcon, Menu, MessageCircle, Mic2, Sparkles, X } from 'lucide-react';
import Home from './pages/Home.jsx';
import Chat from './pages/Chat.jsx';
import Notes from './pages/Notes.jsx';
import Quiz from './pages/Quiz.jsx';
import Viva from './pages/Viva.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'chat', label: 'AI Study Chat', icon: MessageCircle },
  { id: 'notes', label: 'Smart Notes', icon: BookOpen },
  { id: 'quiz', label: 'Quiz Generator', icon: Brain },
  { id: 'viva', label: 'Viva Preparation', icon: Mic2 },
];
const readStored = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [activities, setActivities] = useState(() => readStored('studymate-activities', []));
  const [quizScores, setQuizScores] = useState(() => readStored('studymate-quiz-scores', []));
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { localStorage.setItem('studymate-activities', JSON.stringify(activities)); }, [activities]);
  useEffect(() => { localStorage.setItem('studymate-quiz-scores', JSON.stringify(quizScores)); }, [quizScores]);
  const addActivity = (type, title, scoreData) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const existingQuiz = scoreData && activities.find((activity) => activity.type === 'Quiz' && activity.title === title);
    const activity = existingQuiz
      ? { ...existingQuiz, score: scoreData.score, time }
      : { id: `${now.getTime()}-${Math.random()}`, type, title, time, ...(scoreData ? { score: scoreData.score } : {}) };
    setActivities((current) => existingQuiz
      ? current.map((item) => item.id === existingQuiz.id ? activity : item)
      : [activity, ...current].slice(0, 30));
    if (scoreData) setQuizScores((current) => [
      { id: activity.id, percent: scoreData.percent },
      ...current.filter((item) => item.id !== activity.id),
    ].slice(0, 30));
  };
  const navigate = (page) => { setActivePage(page); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const pageName = NAV_ITEMS.find((item) => item.id === activePage)?.label || 'Home';
  return (
    <div className="app-shell">
      {mobileOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <button className="brand" onClick={() => navigate('home')} aria-label="StudyMate AI home">
          <span className="brand-mark"><Sparkles size={19} /></span><span className="brand-copy"><strong>StudyMate<span>AI</span></strong><small>YOUR LEARNING SPACE</small></span>
        </button>
        <div className="sidebar-label">MENU</div>
        <nav className="side-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => <button className={`nav-item ${activePage === id ? 'active' : ''}`} key={id} onClick={() => navigate(id)}><Icon size={18} /><span>{label}</span>{activePage === id && <span className="nav-indicator" />}</button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><div className="tip-star"><Sparkles size={15} /></div><strong>Little by little</strong><p>Consistency is the secret ingredient to learning.</p><button onClick={() => navigate('notes')}>Make some notes <ChevronLeft size={13} /></button></div>
          <div className="profile-card"><div className="profile-avatar">S</div><div><strong>Student</strong><span>Keep growing ✨</span></div><span className="profile-dot" /></div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
          <div className="breadcrumb"><span>StudyMate</span><span className="breadcrumb-slash">/</span><strong>{pageName}</strong></div>
          <div className="topbar-right"><span className="date-label">{new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}</span><div className="top-avatar">S</div></div>
        </header>
        {activePage === 'home' && <Home navigate={navigate} activities={activities} quizScores={quizScores} />}
        {activePage === 'chat' && <Chat onActivity={addActivity} />}
        {activePage === 'notes' && <Notes onActivity={addActivity} />}
        {activePage === 'quiz' && <Quiz onActivity={addActivity} />}
        {activePage === 'viva' && <Viva onActivity={addActivity} />}
      </main>
    </div>
  );
}

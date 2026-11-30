import React, { useState } from 'react';
import { Bot, MessageCircle, RotateCcw, Send, Sparkles, UserRound } from 'lucide-react';
import { DemoBadge, PageHeading } from '../components/Common.jsx';

const suggestions = ['Explain a difficult concept', 'Help me make a study plan', 'Give me a quick revision tip'];
const answerFor = (question) => {
  const text = question.toLowerCase();
  if (text.includes('study plan') || text.includes('schedule')) {
    return 'A simple study plan works best when it is realistic and has regular breaks. Choose one clear goal for each session, work in focused 25–30 minute blocks, and take a 5-minute break between them. Start with the hardest topic while your energy is high, then finish by reviewing what you learned.';
  }
  if (text.includes('revision') || text.includes('remember') || text.includes('memor')) {
    return 'Try active recall: close your notes and explain the idea from memory, then check what you missed. Space your reviews over several days rather than cramming. Short self-quizzes and teaching the concept to someone else are great ways to strengthen understanding.';
  }
  if (text.includes('hello') || text.includes('hi ') || text === 'hi') {
    return "Hi there! I'm StudyMate, your study companion. Ask me to explain a topic, organize your revision, or share a study strategy. What are you working on today?";
  }
  return `Let's break "${question}" down into manageable pieces. Start by identifying the main idea and the key terms, then connect each detail back to that idea. If you're learning a process, write the steps in order and explain why each one matters. Try recalling the explanation without looking at your notes—anything you can't explain yet is a good place to focus next.`;
};

export default function Chat({ onActivity }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const send = async (value = input) => {
    const question = value.trim();
    if (!question || loading) return;
    setInput(''); setError(''); setLoading(true);
    setMessages((current) => [...current, { role: 'user', text: question }]);
    onActivity('Chat', question.slice(0, 48));
    await new Promise((resolve) => setTimeout(resolve, 750));
    setMessages((current) => [...current, { role: 'assistant', text: answerFor(question) }]);
    setLoading(false);
  };
  return (
    <div className="page-content">
      <PageHeading eyebrow="YOUR STUDY BUDDY" title="AI Study Chat" description="Curious about something? Ask away — no question is too small."><DemoBadge /></PageHeading>
      <div className="chat-layout panel">
        <div className="chat-top"><div className="chat-avatar"><Sparkles size={18} /></div><div><strong>StudyMate Assistant</strong><span><i className="online-dot" /> Here to help you learn</span></div><button className="icon-button clear-chat" onClick={() => { setMessages([]); setError(''); }} disabled={(!messages.length && !error) || loading}><RotateCcw size={15} /> Clear chat</button></div>
        <div className="chat-messages">
          {!messages.length && <div className="chat-welcome"><div className="chat-welcome-icon"><MessageCircle size={25} /></div><h2>Hey, what are you learning today?</h2><p>Ask a question or choose a suggestion to get started.</p><div className="suggestion-list">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)}>{suggestion}<span>↗</span></button>)}</div></div>}
          {messages.map((message, index) => <div key={`${index}-${message.role}`} className={`message-row ${message.role}`}><div className="message-avatar">{message.role === 'assistant' ? <Bot size={17} /> : <UserRound size={17} />}</div><div className="message-bubble"><span className="message-label">{message.role === 'assistant' ? 'StudyMate · Demo' : 'You'}</span><p>{message.text}</p></div></div>)}
          {loading && <div className="message-row assistant"><div className="message-avatar"><Bot size={17} /></div><div className="message-bubble"><span className="message-label">StudyMate · Demo</span><div className="typing-indicator"><i /><i /><i /></div></div></div>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </div>
        <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); send(); }}>
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask anything you're curious about..." aria-label="Your question" />
          <button className="send-button" type="submit" disabled={!input.trim() || loading} aria-label="Send message"><Send size={17} /></button>
        </form>
        <p className="chat-disclaimer">Demo responses are generated locally and may not always be accurate. Double-check important information.</p>
      </div>
    </div>
  );
}

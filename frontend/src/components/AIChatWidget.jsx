import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! I'm Sathish's AI Assistant. Ask me about his projects, tech stack, education, or how to get in touch.",
    },
  ]);

  const endRef = useRef(null);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const quickPrompts = [
    'What are his top projects?',
    'What is his tech stack?',
    'Tell me about his education',
  ];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (customText) => {
    const query = (customText || input).trim();
    if (!query || isTyping) return;

    setMessages((prev) => [...prev, { sender: 'user', text: query }]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch(`${API_URL}/ai-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
        setIsTyping(false);
        return;
      }
    } catch {
      // Fallback below
    }

    const q = query.toLowerCase();
    let reply =
      'Sathish Kumar is a Full Stack Developer & B.E. CSE student (CGPA 7.69) at Sri Shakthi Institute of Engineering and Technology.';
    if (q.includes('project')) {
      reply =
        'Featured projects: 1) Smart Traffic Finder (React, Python, OpenStreetMap), 2) Buddy AI (React, Flask, MongoDB), 3) InfraSight AI (Python, AI, Geospatial), 4) Hostel Booking System (Node.js, Express, MongoDB).';
    } else if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
      reply =
        'Core stack: HTML, CSS, JavaScript, React.js, Node.js, Express.js, Python, Java, MongoDB, MySQL, Git, and GitHub.';
    } else if (q.includes('education') || q.includes('college')) {
      reply =
        'Pursuing B.E. Computer Science & Engineering (2024–2028) at Sri Shakthi Institute of Engineering and Technology with a 7.69 CGPA.';
    }

    setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    setIsTyping(false);
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 95 }}>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Sathish AI Assistant"
            className="btn-neon"
            style={{
              borderRadius: '999px',
              padding: '12px 18px',
              fontSize: '0.86rem',
            }}
          >
            <Sparkles size={16} />
            Ask AI
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="glass-panel"
            style={{
              width: 'min(360px, calc(100vw - 32px))',
              height: '460px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              background: 'var(--bg-glass-strong)',
              border: '1px solid var(--border-accent)',
              boxShadow: 'var(--shadow-glass), var(--shadow-neon)',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'var(--accent-soft)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Bot size={18} color="var(--accent)" />
                <span className="font-display" style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                  Sathish AI
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-main)',
                  display: 'inline-flex',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '84%',
                    padding: '10px 13px',
                    borderRadius: '14px',
                    fontSize: '0.86rem',
                    lineHeight: 1.5,
                    background: msg.sender === 'user' ? 'var(--accent)' : 'var(--input-bg)',
                    color: msg.sender === 'user' ? '#ffffff' : 'var(--text-main)',
                    border: msg.sender === 'user' ? 'none' : '1px solid var(--border-glass)',
                  }}
                >
                  {msg.text}
                </div>
              ))}
              {isTyping && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Thinking...</div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Prompts */}
            <div style={{ padding: '0 12px 8px', display: 'flex', gap: '6px', overflowX: 'auto' }}>
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handleSend(p)}
                  style={{
                    whiteSpace: 'nowrap',
                    padding: '5px 10px',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    background: 'var(--input-bg)',
                    border: '1px solid var(--border-glass)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              style={{
                padding: '10px 12px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                gap: '8px',
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Sathish..."
                aria-label="Ask Sathish AI"
                className="glass-input"
                style={{ padding: '9px 12px', fontSize: '0.86rem' }}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="btn-neon"
                style={{ padding: '9px 12px', borderRadius: '11px' }}
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatWidget;

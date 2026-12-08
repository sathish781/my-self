import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw } from 'lucide-react';

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Hi! I'm **Sathish's AI Assistant**. Ask me anything about Sathish's software projects, technical skills, B.E. CSE education, or contact options!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const quickPrompts = [
    "What are Sathish's top projects?",
    "Tell me about his technical skills",
    "What is his academic background?",
    "How can I contact Sathish?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query || !query.trim()) return;

    const userMsg = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/ai-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: data.reply,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        throw new Error(data.message || 'Failed to get response');
      }
    } catch (err) {
      console.warn('AI Chat fallback:', err.message);
      let fallbackText = "I'm currently operating in fast local mode! Sathish is a Full Stack Developer specializing in React.js, Node.js, Express, MongoDB, Java, and Python. You can explore his projects above or email him directly at sathishkumar46506@gmail.com.";

      const q = query.toLowerCase();
      if (q.includes('project')) {
        fallbackText = "🚀 Sathish's featured projects include:\n1. Smart Traffic Finder (Python, ML, Leaflet)\n2. Smart Book Finder & Exchange Platform (React Native, Expo, MongoDB)\n3. InfraSight AI (React, Express, Gemini AI)\n4. Online Hostel Booking System (Full-Stack MERN)";
      } else if (q.includes('skill')) {
        fallbackText = "⚡ Sathish's technical toolkit includes React.js, Node.js, Express.js, MongoDB, Java (OOP/DSA), Python, JavaScript ES6+, HTML5/CSS3, MySQL, and REST APIs.";
      } else if (q.includes('education') || q.includes('college')) {
        fallbackText = "🎓 Sathish is pursuing B.E. Computer Science & Engineering (2024–2028) at Sri Shakthi Institute of Engineering and Technology with a 7.69 CGPA.";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: fallbackText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderFormattedText = (text) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      let formattedLine = line
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--accent-terracotta); text-decoration:underline;">$1</a>');

      return (
        <div key={i} dangerouslySetInnerHTML={{ __html: formattedLine }} style={{ marginBottom: i < lines.length - 1 ? '4px' : '0' }} />
      );
    });
  };

  return (
    <div className="ai-chat-root-wrapper">
      {/* Compact Mobile-Safe Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="ai-chat-launcher-btn"
          title="Ask Sathish AI"
          aria-label="Open Ask Sathish AI chatbot"
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Bot size={20} />
            <Sparkles size={10} style={{ position: 'absolute', top: '-3px', right: '-5px', color: '#fef08a' }} />
          </div>
          <span className="ai-launcher-label">Ask Sathish AI</span>
          <span className="ai-launcher-pulse" />
        </button>
      )}

      {/* Chat Window Drawer */}
      {isOpen && (
        <div className="ai-chat-window-drawer glass-card">
          {/* Header */}
          <div className="ai-chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="ai-chat-avatar-icon">
                <Bot size={18} color="#ffffff" />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  Sathish AI Assistant
                </h4>
                <div style={{ fontSize: '0.725rem', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                  Online
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="ai-chat-close-btn"
              aria-label="Close AI Chat"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="ai-chat-messages-container">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '10px 14px',
                    borderRadius: msg.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                    background: msg.sender === 'user' ? 'var(--text-main)' : 'var(--bg-card)',
                    color: msg.sender === 'user' ? 'var(--bg-primary)' : 'var(--text-main)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    lineHeight: 1.5,
                    border: msg.sender === 'bot' ? '1px solid var(--border-color)' : 'none',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  {renderFormattedText(msg.text)}
                </div>
                <span style={{ fontSize: '0.675rem', color: 'var(--text-dim)', marginTop: '3px', padding: '0 4px' }}>
                  {msg.time}
                </span>
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-terracotta)', fontSize: '0.8rem', fontWeight: 600, padding: '6px' }}>
                <RefreshCw size={13} className="animate-spin" /> Thinking...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="ai-chat-prompts-bar">
            {quickPrompts.map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSend(prompt)}
                disabled={loading}
                className="ai-chat-prompt-pill"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="ai-chat-input-form"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Sathish..."
              disabled={loading}
              className="ai-chat-text-input"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="ai-chat-send-btn"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <style>{`
        .ai-chat-root-wrapper {
          position: fixed;
          bottom: clamp(14px, 3vw, 24px);
          right: clamp(14px, 3vw, 24px);
          z-index: 999;
        }

        .ai-chat-launcher-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: var(--radius-full);
          background: var(--text-main);
          color: var(--bg-primary);
          border: 1px solid var(--border-color);
          boxShadow: var(--shadow-md);
          cursor: pointer;
          font-weight: 700;
          font-size: 0.85rem;
          transition: all 0.2s ease;
        }

        .ai-chat-launcher-btn:hover {
          transform: translateY(-2px);
          background: var(--accent-terracotta);
          color: #ffffff;
        }

        .ai-launcher-pulse {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-green);
          box-shadow: 0 0 6px var(--accent-green);
        }

        .ai-chat-window-drawer {
          width: 360px;
          max-width: calc(100vw - 28px);
          height: 490px;
          max-height: calc(100vh - 90px);
          display: flex;
          flex-direction: column;
          padding: 0 !important;
          border-radius: 20px !important;
          box-shadow: var(--shadow-lg) !important;
          overflow: hidden;
          background: var(--bg-card) !important;
        }

        .ai-chat-header {
          padding: 14px 16px;
          background: var(--text-main);
          color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ai-chat-avatar-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ai-chat-close-btn {
          background: rgba(255, 255, 255, 0.15);
          border: none;
          color: #ffffff;
          border-radius: 6px;
          padding: 5px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ai-chat-messages-container {
          flex: 1;
          padding: 14px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: var(--bg-primary);
        }

        .ai-chat-prompts-bar {
          padding: 6px 10px;
          background: var(--bg-card);
          border-top: 1px solid var(--border-color);
          display: flex;
          gap: 6px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .ai-chat-prompt-pill {
          white-space: nowrap;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.725rem;
          color: var(--accent-terracotta);
          font-weight: 600;
          cursor: pointer;
          flex-shrink: 0;
        }

        .ai-chat-input-form {
          padding: 10px 12px;
          background: var(--bg-card);
          border-top: 1px solid var(--border-color);
          display: flex;
          gap: 6px;
          align-items: center;
        }

        .ai-chat-text-input {
          flex: 1;
          padding: 8px 12px;
          border-radius: 10px;
          border: 1px solid var(--border-color);
          font-size: 0.85rem;
          outline: none;
          color: var(--text-main);
          background: var(--bg-primary);
        }

        .ai-chat-send-btn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: var(--text-main);
          color: var(--bg-primary);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        @media (max-width: 480px) {
          .ai-launcher-label {
            display: none;
          }
          .ai-chat-launcher-btn {
            padding: 10px;
            border-radius: 50%;
            width: 44px;
            height: 44px;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default AIChatWidget;

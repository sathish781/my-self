import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, User, RefreshCw, ChevronDown } from 'lucide-react';

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Hi! I'm **Sathish's AI Assistant**. Ask me anything about Sathish's software projects, technical skills, B.E. CSE education, or contact details!",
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
    // Basic Markdown conversion for bold, list items, and links
    const lines = text.split('\n');
    return lines.map((line, i) => {
      let formattedLine = line
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#4f46e5; text-decoration:underline;">$1</a>');

      return (
        <div key={i} dangerouslySetInnerHTML={{ __html: formattedLine }} style={{ marginBottom: i < lines.length - 1 ? '4px' : '0' }} />
      );
    });
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }}>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="ai-chat-launcher"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 20px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #4f46e5 0%, #0891b2 100%)',
            color: '#ffffff',
            border: 'none',
            boxShadow: '0 8px 30px rgba(79, 70, 229, 0.4)',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.92rem',
            transition: 'all 0.3s ease',
          }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Bot size={22} />
            <Sparkles size={12} style={{ position: 'absolute', top: '-4px', right: '-6px', color: '#fef08a' }} />
          </div>
          <span>Ask Sathish AI</span>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#10b981',
              boxShadow: '0 0 8px #10b981'
            }}
          />
        </button>
      )}

      {/* Chat Window Drawer */}
      {isOpen && (
        <div
          className="ai-chat-window glass-card"
          style={{
            width: '380px',
            maxWidth: 'calc(100vw - 32px)',
            height: '520px',
            maxHeight: 'calc(100vh - 100px)',
            display: 'flex',
            flexDirection: 'column',
            padding: 0,
            borderRadius: '24px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.8)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '16px 20px',
              background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.95), rgba(8, 145, 178, 0.95))',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bot size={20} color="#ffffff" />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                  Sathish AI Assistant
                </h4>
                <div style={{ fontSize: '0.75rem', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                  Online & Ready to Help
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                color: '#ffffff',
                borderRadius: '8px',
                padding: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Feed */}
          <div
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: 'rgba(248, 250, 252, 0.65)',
            }}
          >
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
                    padding: '12px 16px',
                    borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                    background: msg.sender === 'user'
                      ? 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)'
                      : '#ffffff',
                    color: msg.sender === 'user' ? '#ffffff' : '#0f172a',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    lineHeight: 1.5,
                    boxShadow: msg.sender === 'user'
                      ? '0 4px 14px rgba(79, 70, 229, 0.25)'
                      : '0 2px 10px rgba(15, 23, 42, 0.05)',
                    border: msg.sender === 'bot' ? '1px solid rgba(226, 232, 240, 0.8)' : 'none',
                  }}
                >
                  {renderFormattedText(msg.text)}
                </div>
                <span
                  style={{
                    fontSize: '0.7rem',
                    color: '#64748b',
                    marginTop: '4px',
                    padding: '0 4px',
                  }}
                >
                  {msg.time}
                </span>
              </div>
            ))}

            {loading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontSize: '0.85rem', fontWeight: 600, padding: '8px' }}>
                <RefreshCw size={14} className="animate-spin" /> Sathish AI is thinking...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div
            style={{
              padding: '8px 12px',
              background: '#ffffff',
              borderTop: '1px solid rgba(226, 232, 240, 0.8)',
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}
          >
            {quickPrompts.map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSend(prompt)}
                disabled={loading}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '5px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(241, 245, 249, 0.9)',
                  border: '1px solid rgba(203, 213, 225, 0.8)',
                  fontSize: '0.75rem',
                  color: '#4f46e5',
                  fontWeight: 600,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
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
            style={{
              padding: '12px 16px',
              background: '#ffffff',
              borderTop: '1px solid rgba(226, 232, 240, 0.8)',
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Sathish..."
              disabled={loading}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(203, 213, 225, 0.8)',
                fontSize: '0.9rem',
                outline: 'none',
                color: '#0f172a',
                background: '#f8fafc',
              }}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #4f46e5 0%, #0891b2 100%)',
                color: '#ffffff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                opacity: loading || !input.trim() ? 0.6 : 1,
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIChatWidget;

import React, { useState } from 'react';
import { aiService } from '../services/api.js';
import toast from 'react-hot-toast';
import { Bot, Send, Sparkles, User, RefreshCw } from 'lucide-react';

const Advisor = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: "Hello! I am your AI Personal Finance Advisor. I'm ready to audit your wallet. I have direct secure access to your logged income, expenses, and monthly budget settings.",
      time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    },
    {
      id: 2,
      sender: 'assistant',
      text: "Click the quick prompt below to start auditing, or ask me for advice!",
      time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
      isQuickAction: true
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const triggerAdviceQuery = async (customMessageText) => {
    setLoading(true);

    // 1. Add user message to log
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: customMessageText,
      time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev.filter(m => !m.isQuickAction), userMsg]);

    try {
      // 2. Query backend AI Advisor
      const response = await aiService.getAdvice();
      const adviceContent = response.data.advice;

      // 3. Add advisor reply to log
      const advisorMsg = {
        id: Date.now() + 1,
        sender: 'assistant',
        text: adviceContent,
        time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, advisorMsg]);
    } catch (error) {
      console.error('AI query error:', error);
      toast.error('Failed to contact the AI Advisor');
      
      // Add error notice message
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 2,
          sender: 'assistant',
          text: "⚠️ Sorry, I encountered an error checking your data. Please make sure your server is running and database is connected.",
          time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQuery = input.trim();
    setInput('');
    triggerAdviceQuery(userQuery);
  };

  const handleQuickAction = () => {
    triggerAdviceQuery("How can I reduce my expenses?");
  };

  // Helper to render Markdown bullet points and bold text safely
  const formatText = (text) => {
    return text.split('\n').map((line, idx) => {
      // Check if line is a header
      if (line.startsWith('###')) {
        return <h4 key={idx} className="mt-4 mb-2 text-base font-extrabold text-green-700 first:mt-0">{line.replace('###', '').trim()}</h4>;
      }
      if (line.startsWith('##')) {
        return <h3 key={idx} className="mt-5 mb-2 text-lg font-bold text-green-700">{line.replace('##', '').trim()}</h3>;
      }
      if (line.startsWith('*') || line.startsWith('-')) {
        return (
          <ul key={idx} className="list-disc pl-5 my-1 text-slate-700">
            <li>{replaceBold(line.substring(1).trim())}</li>
          </ul>
        );
      }
      // Numeric list formatting
      const numListMatch = line.match(/^(\d+)\.\s(.*)/);
      if (numListMatch) {
        return (
          <ol key={idx} className="list-decimal pl-5 my-1 text-slate-700">
            <li>{replaceBold(numListMatch[2])}</li>
          </ol>
        );
      }
      // Standard paragraph
      return <p key={idx} className="my-1.5 leading-relaxed text-slate-700">{replaceBold(line)}</p>;
    });
  };

  // Helper to replace **bold** with React strong tag
  const replaceBold = (str) => {
    const parts = str.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} className="font-bold text-slate-900">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">AI Financial Advisor</h1>
          <p className="ag-page-subtitle">Ask the AI agent for cost auditing, savings strategies, and smart budgets</p>
        </div>
        <span className="ag-page-icon"><Sparkles className="h-6 w-6" /></span>
      </div>

      {/* Chat Window Frame */}
      <div className="ag-chat h-[60vh] animate-fade-up">
        {/* Chat Header */}
        <div className="ag-chat-header">
          <div className="ag-avatar h-10 w-10 bg-slate-200 text-green-700">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Advisor Assistant</h4>
            <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Online
            </span>
          </div>
        </div>

        {/* Chat bubble body container */}
        <div className="ag-chat-body">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              {/* Profile Avatar */}
              <div className={`ag-avatar ${
                msg.sender === 'user' ? 'bg-gradient-to-br from-green-600 to-green-500' : 'bg-slate-200 text-green-700'
              }`}>
                {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>

              {/* Chat bubble text */}
              <div className="space-y-1">
                {msg.isQuickAction ? (
                  <div className="ag-bubble ag-bubble-assistant">
                    <p className="mb-3 text-sm text-slate-700">{msg.text}</p>
                    <button
                      onClick={handleQuickAction}
                      disabled={loading}
                      className="ag-btn ag-btn-blue"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Ask: "How can I reduce my expenses?"</span>
                    </button>
                  </div>
                ) : (
                  <div className={`ag-bubble ${
                    msg.sender === 'user'
                      ? 'ag-bubble-user'
                      : 'ag-bubble-assistant'
                  }`}>
                    {msg.sender === 'user' ? msg.text : formatText(msg.text)}
                  </div>
                )}
                <p className={`text-[10px] text-slate-500 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}

          {/* Typing Indicator spinner */}
          {loading && (
            <div className="flex gap-3 max-w-[80%] mr-auto">
              <div className="ag-avatar bg-slate-200 text-green-700">
                <Bot className="h-4 w-4" />
              </div>
              <div className="ag-bubble ag-bubble-assistant">
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 animate-spin text-green-600" />
                  <span className="text-xs font-medium text-slate-700 animate-pulse">
                    AI Advisor is auditing transactions...
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input box form footer */}
        <form onSubmit={handleSend} className="ag-chat-footer">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask for savings tips or financial details..."
              className="ag-input ag-input--plain flex-1"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="ag-btn ag-btn-blue ag-btn-icon"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Advisor;

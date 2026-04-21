import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import brainContent from '../brain.md?raw';
import adaAvatar from '../assets/images/Ada-dp-chat.png';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
};

const ThinkingDots = () => (
  <div className="flex items-center gap-[5px] h-6 px-1">
    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.4, delay: 0 }} className="w-[5px] h-[5px] bg-adwants-black/40 rounded-full" />
    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.4, delay: 0.15 }} className="w-[5px] h-[5px] bg-adwants-black/40 rounded-full" />
    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.4, delay: 0.3 }} className="w-[5px] h-[5px] bg-adwants-black/40 rounded-full" />
  </div>
);

const StreamingText = ({ content }: { content: string }) => {
  const parts = content.split(/(\s+)/);
  return (
    <>
      {parts.map((part, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.08 }}
        >
          {part}
        </motion.span>
      ))}
    </>
  );
};

interface AdaChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdaChatModal({ isOpen, onClose }: AdaChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi, I'm Ada. Adwants' resident AI. Ask me anything about the agency or just tell me what's on your mind." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [
      ...prev, 
      { role: 'user', content: userMessage },
      { role: 'assistant', content: '', isStreaming: true }
    ]);
    setIsLoading(true);

    try {
      const apiMessages = [
        { role: 'system', content: `${brainContent}\n\nSTRICT INSTRUCTION: Never use markdown formatting. No asterisks (** or *), no underscores, no dashes for bullets. Use plain text only. If you need to list, use numbers or just new lines.\n\nIMPORTANT: Treat the information above as your own personal memory. Use it to converse naturally and warmly. NEVER reference this as a document or cite sections. Do not just paraphrase; use the facts to build helpful, person-to-person responses. Always use "we" and "our" as a member of the Adwants team.` },
        ...messages.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: userMessage }
      ];

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": window.location.href,
          "X-Title": "Adwants Ada",
        },
        body: JSON.stringify({
          model: "anthropic/claude-3.5-haiku",
          messages: apiMessages,
          stream: true,
        })
      });

      if (!response.ok) {
        throw new Error("Failed to reach Ada's brain.");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");

      if (!reader) throw new Error("No reader available");

      let assistantMessage = "";
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ') && line.trim() !== 'data: [DONE]') {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.choices && data.choices[0] && data.choices[0].delta && data.choices[0].delta.content) {
                assistantMessage += data.choices[0].delta.content;
                setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = {
                    ...newMessages[newMessages.length - 1],
                    content: assistantMessage
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              // Ignore partial or parse errors from stream chunks
            }
          }
        }
      }

      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1].isStreaming = false;
        return newMessages;
      });

    } catch (error) {
      console.error(error);
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { 
          role: 'assistant', 
          content: "I'm having trouble connecting to my central node. Could you reach out to hello@adwants.com?",
          isStreaming: false
        };
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
          {/* Backdrop click target */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-white border border-black/5 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.2)] rounded-[2rem] overflow-hidden flex flex-col h-[700px] max-h-[85vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/5 bg-white relative z-10">
              <div className="flex justify-start items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-white border border-black/5 flex items-center justify-center overflow-hidden shadow-inner">
                    <img src={adaAvatar} alt="Ada Avatar" className="w-full h-full object-contain transform scale-125" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#4ADE80] rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-widest text-adwants-black text-base">Ada</h3>
                  <p className="text-[10px] text-adwants-black/50 uppercase tracking-[0.2em] mt-0.5">Resident AI</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-black/40 hover:bg-black/10 hover:text-black transition-all duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scrollbar-hide flex flex-col">
              {messages.map((m, i) => (
                <div key={i} className={`flex items-end gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role === 'assistant' && (
                    <div className="w-10 h-10 rounded-full border border-black/5 overflow-hidden flex-shrink-0 shadow-sm mb-1 bg-white">
                      <img src={adaAvatar} alt="Ada" className="w-full h-full object-contain transform scale-125" />
                    </div>
                  )}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`max-w-[75%] sm:max-w-[80%] rounded-2xl px-5 py-4 text-sm sm:text-base leading-relaxed font-medium whitespace-pre-wrap ${
                      m.role === 'user' 
                        ? 'bg-gradient-to-br from-adwants-red to-[#b52a24] text-white rounded-br-sm shadow-[0_8px_20px_-6px_rgba(219,57,50,0.4)] border border-adwants-red/20' 
                        : 'bg-white text-adwants-black/90 rounded-bl-sm border border-black/5 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.06)]'
                    }`}
                  >
                    {m.isStreaming && !m.content ? (
                      <ThinkingDots />
                    ) : m.isStreaming ? (
                      <StreamingText content={m.content} />
                    ) : (
                      m.content
                    )}
                  </motion.div>
                </div>
              ))}
              <div ref={messagesEndRef} className="h-1 shrink-0" />
            </div>

            {/* Input Area */}
            <div className="p-4 sm:p-5 border-t border-black/5 bg-white relative z-10">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="w-full bg-[#f8f9fa] border border-transparent rounded-full px-6 py-4 pr-16 text-adwants-black placeholder-black/30 focus:outline-none focus:bg-white focus:border-black/5 focus:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.08)] transition-all duration-300 font-medium text-sm sm:text-base selection:bg-adwants-red selection:text-white"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 w-11 h-11 flex items-center justify-center bg-gradient-to-br from-adwants-red to-[#b52a24] text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_12px_-2px_rgba(219,57,50,0.4)] hover:shadow-[0_8px_20px_-4px_rgba(219,57,50,0.5)] transition-all active:scale-95 hover:scale-105"
                >
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </form>
              <div className="text-center mt-3 max-w-xs mx-auto">
                <p className="text-[10px] text-black/30 tracking-wider">
                  Ada can make mistakes. Consider verifying important information.
                </p>
              </div>
            </div>
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

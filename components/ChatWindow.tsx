
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Task } from '../types';
import { MessageBubble } from './Message';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';

interface ChatWindowProps {
  task: Task | null;
  messages: Message[];
  isLoading: boolean;
  onSubmit: (query: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ task, messages, isLoading, onSubmit }) => {
  const [query, setQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSubmit(query.trim());
      setQuery('');
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full bg-gray-900">
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {task ? (
            <>
              <div className="space-y-4">
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-700 rounded-lg p-4 max-w-2xl">
                       <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                       </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-400">Welcome to the AI Helper</h2>
                <p className="text-gray-500 mt-2">Please select an assignment task from the sidebar to begin.</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="p-6 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700 sticky bottom-0">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="relative">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder={task ? `Ask a question about "${task.title}"...` : "Select a task first..."}
              disabled={!task || isLoading}
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-4 pr-16 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              rows={1}
            />
            <button
              type="submit"
              disabled={!task || isLoading || !query.trim()}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-blue-600 text-white disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors"
            >
              <PaperAirplaneIcon className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

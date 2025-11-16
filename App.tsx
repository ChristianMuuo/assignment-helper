
import React, { useState, useCallback } from 'react';
import { AssignmentSelector } from './components/AssignmentSelector';
import { ChatWindow } from './components/ChatWindow';
import { ASSIGNMENTS } from './constants';
import { Task, Message } from './types';
import { generateAssignmentHelp } from './services/geminiService';

const App: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectTask = useCallback((task: Task) => {
    setSelectedTask(task);
    setMessages([
      {
        id: 'initial',
        sender: 'ai',
        content: `I'm ready to help with **${task.title}**. What would you like to know?`,
      },
    ]);
  }, []);

  const handleSubmitQuery = useCallback(async (query: string) => {
    if (!selectedTask || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), sender: 'user', content: query };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const assignment = ASSIGNMENTS.find(a => a.tasks.some(t => t.id === selectedTask.id));
    if (assignment) {
      const responseContent = await generateAssignmentHelp(assignment, selectedTask, query);
      const aiMessage: Message = { id: (Date.now() + 1).toString(), sender: 'ai', content: responseContent };
      setMessages(prev => [...prev, aiMessage]);
    }
    setIsLoading(false);
  }, [selectedTask, isLoading]);

  return (
    <div className="flex h-screen font-sans bg-gray-900 text-gray-200">
      <AssignmentSelector 
        assignments={ASSIGNMENTS} 
        selectedTaskId={selectedTask?.id} 
        onSelectTask={handleSelectTask} 
      />
      <main className="flex-1 flex flex-col h-screen">
        <ChatWindow 
          task={selectedTask}
          messages={messages}
          isLoading={isLoading}
          onSubmit={handleSubmitQuery}
        />
      </main>
    </div>
  );
};

export default App;

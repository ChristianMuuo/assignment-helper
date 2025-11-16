
import React from 'react';
import { Assignment, Task } from '../types';

interface AssignmentSelectorProps {
  assignments: Assignment[];
  selectedTaskId: string | undefined;
  onSelectTask: (task: Task) => void;
}

export const AssignmentSelector: React.FC<AssignmentSelectorProps> = ({ assignments, selectedTaskId, onSelectTask }) => {
  return (
    <aside className="w-1/3 max-w-sm h-full bg-gray-800 p-6 overflow-y-auto border-r border-gray-700 hidden md:block">
      <h1 className="text-2xl font-bold text-white mb-2">AI Assignment Helper</h1>
      <p className="text-gray-400 mb-8">Select a task to get started.</p>
      <nav className="space-y-6">
        {assignments.map(assignment => (
          <div key={assignment.id}>
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
              {assignment.title}
            </h2>
            <ul className="space-y-2">
              {assignment.tasks.map(task => (
                <li key={task.id}>
                  <button
                    onClick={() => onSelectTask(task)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors duration-200 ${
                      selectedTaskId === task.id
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {task.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};

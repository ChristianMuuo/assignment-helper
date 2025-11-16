
import React, { useState, useCallback } from 'react';
import { Message } from '../types';
import { CodeBracketIcon } from './icons/CodeBracketIcon';
import { CheckIcon } from './icons/CheckIcon';

const CodeBlock: React.FC<{ codeContent: string }> = ({ codeContent }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(codeContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [codeContent]);

  return (
    <div className="relative bg-gray-900/80 rounded-md my-4">
      <div className="flex justify-between items-center px-4 py-2 bg-gray-700/50 rounded-t-md">
        <span className="text-xs font-sans text-gray-400">Python Code</span>
        <button
          onClick={handleCopy}
          className="flex items-center text-xs text-gray-300 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <CheckIcon className="w-4 h-4 mr-1 text-green-400" />
              Copied!
            </>
          ) : (
            <>
              <CodeBracketIcon className="w-4 h-4 mr-1" />
              Copy code
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-sm text-white overflow-x-auto">
        <code className="font-mono">{codeContent}</code>
      </pre>
    </div>
  );
};

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const parts = content.split(/(```python[\s\S]*?```|```[\s\S]*?```)/g);

  return (
    <div>
      {parts.map((part, index) => {
        if (part.startsWith('```')) {
          const codeContent = part.replace(/```python|```/g, '').trim();
          return <CodeBlock key={index} codeContent={codeContent} />;
        }
        
        const textWithBreaks = part.split('\n').map((line, i) => {
            let processedLine = line
                .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>');

            if (/^\s*[-*]\s/.test(line)) {
                return <li key={i} className="ml-5 list-disc" dangerouslySetInnerHTML={{ __html: processedLine.replace(/^\s*[-*]\s/, '') }} />;
            }
            if (/^\s*\d+\.\s/.test(line)) {
                return <li key={i} className="ml-5 list-decimal" dangerouslySetInnerHTML={{ __html: processedLine.replace(/^\s*\d+\.\s/, '') }} />;
            }
            
            return <p key={i} dangerouslySetInnerHTML={{ __html: processedLine }} />;
        });
        
        return <div key={index} className="prose prose-invert prose-p:my-1 prose-li:my-1">{textWithBreaks}</div>;

      })}
    </div>
  );
};

export const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.sender === 'user';
  const isAi = message.sender === 'ai';

  const bubbleClasses = isUser
    ? 'bg-blue-600 text-white self-end'
    : 'bg-gray-700 text-gray-200 self-start';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`rounded-lg p-4 max-w-2xl w-full ${bubbleClasses}`}>
        {isAi ? <MarkdownRenderer content={message.content} /> : <p>{message.content}</p>}
      </div>
    </div>
  );
};

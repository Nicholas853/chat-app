import React from 'react';

export interface Message {
  id: number;
  user: 'me' | 'other';
  text: string;
  name?: string;
}

export interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  return (
    <div className="flex flex-col gap-3 pb-2 overflow-y-auto h-full px-5">
      {messages.map((msg) => (
        <div key={msg.id} className={`flex ${msg.user === 'me' ? 'justify-end' : 'justify-start'}`}>
          <div
            className={`max-w-[75%] px-4 py-2 rounded-xl shadow-glass backdrop-blur-md text-sm
              ${msg.user === 'me' ? 'bg-accent2 text-white glass' : 'glass-dark text-white'}
            `}>
            {msg.name && <div className="font-semibold text-xs mb-1 opacity-80">{msg.name}</div>}
            <div>{msg.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageList;

'use client';

import React, { useState, useRef, useEffect } from 'react';
import MessageList, { Message } from './MessageList';
import MessageInput from './MessageInput';
import PurchaseModal from './PurchaseModal';

const initialMessages: Message[] = [
  { id: 1, user: 'other', name: 'Alice', text: 'Hi there! 👋' },
  { id: 2, user: 'me', text: 'Hello Alice! How can I help you?' },
  { id: 3, user: 'other', name: 'Alice', text: 'Can I purchase more tokens?' },
  { id: 4, user: 'me', text: 'Of course! Just click the button below.' },
];

const ChatPanel: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { id: prev.length + 1, user: 'me', text }]);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-[70vh] sm:h-[600px] w-full">
      <div className="flex-1 overflow-y-auto mb-4">
        <MessageList messages={messages} />
        <div ref={messagesEndRef} />
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-2 px-5">
        <div className="flex-1 w-full">
          <MessageInput onSend={handleSend} />
        </div>
        <button
          className="mt-2 sm:mt-0 sm:ml-2 px-4 py-2 rounded-xl bg-accent2 text-white font-semibold shadow-glass transition hover:bg-accent hover:scale-105 hover:cursor-pointer active:scale-95"
          onClick={() => setModalOpen(true)}
          type="button">
          Purchase Tokens
        </button>
      </div>
      <PurchaseModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default ChatPanel;

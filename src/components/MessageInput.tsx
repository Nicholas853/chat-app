import React, { useState } from 'react';

export interface MessageInputProps {
  onSend: (text: string) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSend }) => {
  const [value, setValue] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const handleSend = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <form
      className="flex items-center gap-2 w-full"
      onSubmit={(e) => {
        e.preventDefault();
        handleSend();
      }}
      autoComplete="off">
      <input
        type="text"
        placeholder="Type your message..."
        className="flex-1 px-4 py-2 rounded-xl glass-dark text-white placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-accent bg-transparent"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        autoFocus
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-xl bg-accent2 text-white font-semibold shadow-glass transition hover:bg-accent hover:scale-105 hover:cursor-pointer active:scale-95"
        disabled={!value.trim()}>
        Send
      </button>
    </form>
  );
};

export default MessageInput;

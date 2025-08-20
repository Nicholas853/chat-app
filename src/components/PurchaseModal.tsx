import React from 'react';

export interface PurchaseModalProps {
  open: boolean;
  onClose: () => void;
}

const PurchaseModal: React.FC<PurchaseModalProps> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="glass-dark p-8 rounded-xl shadow-glass w-full max-w-md relative">
        <h2 className="text-xl font-bold mb-4 text-white">Purchase Tokens</h2>
        <p className="mb-6 text-white/90">
          This is a demo modal. Here you could integrate your payment flow or show more info.
        </p>
        <button
          className="absolute top-3 right-3 text-white/70 hover:text-white text-2xl font-bold focus:outline-none transition hover:scale-110 hover:cursor-pointer active:scale-95"
          onClick={onClose}
          aria-label="Close"
          type="button">
          ×
        </button>
        <button
          className="mt-2 w-full px-4 py-2 rounded-xl bg-accent2 text-white font-semibold shadow-glass transition hover:bg-accent hover:scale-105 hover:cursor-pointer active:scale-95"
          onClick={onClose}
          type="button">
          Close
        </button>
      </div>
    </div>
  );
};

export default PurchaseModal;

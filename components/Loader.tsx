import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-card rounded-xl shadow-2xl border border-card-border h-full backdrop-blur-xl">
      <div className="w-16 h-16 border-4 border-primary border-dashed rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-semibold text-text">Analyzing & Rewriting...</p>
      <p className="text-sm text-text-muted">Please wait, AI is working its magic.</p>
    </div>
  );
};

export default Loader;
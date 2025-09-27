import React from 'react';
import { Tone, Mode, Language, RewriteOptions } from '../types';

interface InputFormProps {
  text: string;
  setText: (text: string) => void;
  options: RewriteOptions;
  setOptions: (options: RewriteOptions) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ text, setText, options, setOptions, onSubmit, isLoading }) => {
    
  const handleOptionChange = <K extends keyof RewriteOptions,>(key: K, value: RewriteOptions[K]) => {
    setOptions({ ...options, [key]: value });
  };
  
  return (
    <div className="p-6 sm:p-8 bg-card rounded-2xl shadow-2xl border border-card-border flex flex-col gap-6 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary font-bold text-lg border border-primary/50">1</div>
        <h2 className="text-3xl font-bold text-text">Input Your Text</h2>
      </div>
      
      <div className="flex-grow flex flex-col">
        <label htmlFor="text-input" className="sr-only">Enter text to rewrite</label>
        <div className="relative">
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here to be analyzed and rewritten..."
            className="w-full h-64 p-4 text-text-muted bg-slate-900/70 border border-slate-700/80 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition duration-150 resize-none text-base"
            disabled={isLoading}
          />
          <span className="absolute bottom-3 right-3 text-xs text-text-muted">{text.length} / 5000</span>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-text mb-3">Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <OptionSelect label="Tone" value={options.tone} onChange={(v) => handleOptionChange('tone', v as Tone)} options={Object.values(Tone)} disabled={isLoading} />
          <OptionSelect label="Mode" value={options.mode} onChange={(v) => handleOptionChange('mode', v as Mode)} options={Object.values(Mode)} disabled={isLoading} />
          <OptionSelect label="Language" value={options.language} onChange={(v) => handleOptionChange('language', v as Language)} options={Object.values(Language)} disabled={isLoading} />
        </div>
      </div>
      
      <button
        onClick={onSubmit}
        disabled={isLoading || !text.trim()}
        className="w-full flex items-center justify-center gap-3 px-6 py-4 border border-transparent text-lg font-bold rounded-lg text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background disabled:bg-slate-700 disabled:from-slate-700 disabled:to-slate-700 disabled:text-text-muted disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.456-2.456L12.75 18l1.178-.398a3.375 3.375 0 002.456-2.456L16.5 14.25l.398 1.178a3.375 3.375 0 002.456 2.456L20.25 18l-1.178.398a3.375 3.375 0 00-2.456 2.456z" />
            </svg>
            Rewrite Text
          </>
        )}
      </button>
    </div>
  );
};

interface OptionSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  disabled: boolean;
}

const OptionSelect: React.FC<OptionSelectProps> = ({ label, value, onChange, options, disabled }) => (
  <div>
    <label htmlFor={label} className="block text-sm font-medium text-text-muted">{label}</label>
    <select
      id={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-700 bg-slate-900/70 text-text focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
    >
      {options.map(opt => (
        <option key={opt} value={opt} className="bg-slate-900">{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
      ))}
    </select>
  </div>
);

export default InputForm;
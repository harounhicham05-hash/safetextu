import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Tone, Mode, Language, RewriteOptions, RewriteResponse } from './types';
import { rewriteText } from './services/geminiService';
import InputForm from './components/InputForm';
import OutputDisplay from './components/OutputDisplay';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [text, setText] = useState<string>('Example: My new email is john.doe@example.com, please update my contact info. Also, I need to know how to assemble this device.');
  const [options, setOptions] = useState<RewriteOptions>({
    tone: Tone.Neutral,
    mode: Mode.Balanced,
    language: Language.English,
  });
  const [result, setResult] = useState<RewriteResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSubmit = useCallback(async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await rewriteText(text, options);
      setResult(response);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [text, options]);

  const handleStartOver = () => {
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    if (result || error) {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result, error]);

  return (
    <div className="min-h-screen text-text p-4 sm:p-6 lg:p-8 selection:bg-primary/20">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">
        <header className="text-center">
            <div className="inline-flex items-center justify-center gap-4 mb-4">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M2 7L12 12M12 22V12M22 7L12 12M17 4.5L7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-text tracking-tight">
                    AI-SafeText Rewriter
                </h1>
            </div>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              An expert system to transform any text into a safety-compliant version while preserving its core meaning.
            </p>
        </header>

        <main>
            <InputForm
              text={text}
              setText={setText}
              options={options}
              setOptions={setOptions}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
        </main>
        
        <div ref={resultsRef} className="min-h-[500px]">
            {isLoading && <Loader />}
            {error && (
                <div className="p-6 bg-red-900/50 border-l-4 border-red-500 text-red-200 rounded-lg shadow-2xl flex flex-col items-center justify-center text-center gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                        <h3 className="font-bold text-lg mb-1">An Error Occurred</h3>
                        <p className="text-sm text-red-200/80">{error}</p>
                    </div>
                     <button onClick={handleStartOver} className="mt-2 px-4 py-2 text-sm font-semibold bg-red-500/20 hover:bg-red-500/40 text-white rounded-md transition-colors">
                        Try Again
                     </button>
                </div>
            )}
            {result && (
              <div className="flex flex-col gap-6">
                <OutputDisplay result={result} />
                <button onClick={handleStartOver} className="self-center px-6 py-2 text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-text-muted rounded-full transition-colors">
                    Start Over
                </button>
              </div>
            )}
        </div>

        <footer className="text-center mt-4 text-sm text-text-muted/50">
            <p>Powered by Google Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
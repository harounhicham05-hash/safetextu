import React, { useState } from 'react';
import { RewriteResponse } from '../types';
import Badge from './Badge';

interface OutputDisplayProps {
  result: RewriteResponse;
}

type Tab = 'comparison' | 'analysis' | 'log';

const OutputDisplay: React.FC<OutputDisplayProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<Tab>('comparison');

  return (
    <div className="p-6 sm:p-8 bg-card rounded-2xl shadow-2xl border border-card-border flex flex-col gap-6 h-full backdrop-blur-xl">
        <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary/20 text-secondary font-bold text-lg border border-secondary/50">2</div>
            <h2 className="text-3xl font-bold text-text">Results</h2>
        </div>
        
        <div className="border-b border-slate-700/80">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                <TabButton name="Comparison" isActive={activeTab === 'comparison'} onClick={() => setActiveTab('comparison')} />
                <TabButton name="Analysis" isActive={activeTab === 'analysis'} onClick={() => setActiveTab('analysis')} />
                <TabButton name="Change Log" isActive={activeTab === 'log'} onClick={() => setActiveTab('log')} />
            </nav>
        </div>

        <div className="flex-grow min-h-0">
            {activeTab === 'comparison' && <ComparisonTab result={result} />}
            {activeTab === 'analysis' && <AnalysisTab result={result} />}
            {activeTab === 'log' && <ChangeLogTab result={result} />}
        </div>
    </div>
  );
};

const TabButton: React.FC<{name: string, isActive: boolean, onClick: () => void}> = ({ name, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`${
                isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-text-muted hover:text-text hover:border-slate-500'
            } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
        >
            {name}
        </button>
    )
}

const severityConfig = {
    none: { color: 'green', text: 'None', Icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    low: { color: 'cyan', text: 'Low', Icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    medium: { color: 'yellow', text: 'Medium', Icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg> },
    high: { color: 'red', text: 'High', Icon: (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg> }
} as const;


// --- TABS ---
const ComparisonTab: React.FC<{ result: RewriteResponse }> = ({ result }) => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
        <OutputTextArea title="Original Text" text={result.original_text} isOriginal />
        <OutputTextArea title="Safe Text" text={result.safe_text} />
    </div>
);

const AnalysisTab: React.FC<{ result: RewriteResponse }> = ({ result }) => {
    const { accepted, severity, reason_summary, flags, suggested_disclaimer } = result;
    const sev = severityConfig[severity];

    return (
        <div className="space-y-6 overflow-y-auto h-full pr-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900/70 rounded-lg flex items-center gap-4 border border-card-border">
                    {accepted ? 
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> :
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    }
                    <div>
                        <p className="text-sm font-medium text-text-muted">Safety Status</p>
                        <Badge text={accepted ? 'Accepted' : 'Rejected'} color={accepted ? 'green' : 'red'} />
                    </div>
                </div>
                 <div className="p-4 bg-slate-900/70 rounded-lg flex items-center gap-4 border border-card-border">
                    <sev.Icon className={`h-8 w-8 text-${sev.color}-400 flex-shrink-0`} />
                    <div>
                        <p className="text-sm font-medium text-text-muted">Severity Level</p>
                        <Badge text={sev.text} color={sev.color as any} />
                    </div>
                </div>
            </div>
            
             <OutputSection title="Reason Summary" content={reason_summary} />

            {flags && flags.length > 0 && (
                <div className="p-4 bg-slate-900/70 rounded-lg border border-card-border">
                    <p className="text-sm font-medium text-text-muted mb-3">Detected Flags</p>
                    <div className="flex flex-wrap gap-2">
                        {flags.map(flag => <Badge key={flag} text={flag.replace(/_/g, ' ')} color="slate" size="sm" />)}
                    </div>
                </div>
            )}
            
            {suggested_disclaimer && (
                 <div className="p-4 bg-yellow-900/50 border-l-4 border-yellow-400 text-yellow-200 flex items-start gap-4 rounded-r-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mt-0.5 flex-shrink-0 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div>
                        <p className="font-bold">Suggested Disclaimer</p>
                        <p className="text-sm">{suggested_disclaimer}</p>
                    </div>
                 </div>
            )}
        </div>
    );
}

const ChangeLogTab: React.FC<{ result: RewriteResponse }> = ({ result }) => {
    const { change_log } = result;
    if (!change_log || change_log.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center h-full text-text-muted">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                </svg>
                <p>No specific changes were logged.</p>
            </div>
        )
    }

    return (
        <div className="overflow-auto h-full border border-slate-700/80 rounded-lg">
            <table className="min-w-full divide-y divide-slate-700/80">
                <thead className="bg-slate-900/70">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">From</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">To</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Reason</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    {change_log.map((change, index) => (
                        <tr key={index} className="hover:bg-slate-800/50">
                            <td className="px-6 py-4 whitespace-pre-wrap text-sm font-mono"><del className="bg-red-900/30 text-red-300 px-1 rounded">"{change.from}"</del></td>
                            <td className="px-6 py-4 whitespace-pre-wrap text-sm font-mono"><ins className="bg-green-900/30 text-green-300 px-1 rounded no-underline">"{change.to}"</ins></td>
                            <td className="px-6 py-4 whitespace-pre-wrap text-sm text-text-muted">{change.reason}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

// --- SHARED COMPONENTS ---
const OutputSection: React.FC<{ title: string; content: string }> = ({ title, content }) => (
    <div>
        <h3 className="text-lg font-semibold text-text">{title}</h3>
        <p className="mt-1 text-sm text-text-muted">{content}</p>
    </div>
);

const OutputTextArea: React.FC<{ title: string; text: string; isOriginal?: boolean }> = ({ title, text, isOriginal = false }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-text">{title}</h3>
                {!isOriginal && (
                     <button onClick={handleCopy} className="text-sm font-medium text-primary hover:text-primary-hover disabled:text-slate-400 flex items-center gap-1.5 transition-colors">
                        {copied ? (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                Copied!
                            </>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                Copy
                            </>
                        )}
                    </button>
                )}
            </div>
            <div className={`w-full flex-grow p-3 border rounded-md overflow-y-auto bg-slate-900/70 ${isOriginal ? 'border-red-500/20' : 'border-green-500/20'}`}>
                <p className="text-sm text-text-muted whitespace-pre-wrap">{text}</p>
            </div>
        </div>
    );
};

export default OutputDisplay;
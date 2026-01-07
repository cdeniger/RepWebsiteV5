import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Loader2, Lock } from 'lucide-react';
import { Button } from './Button';
import { DiagnosticState, DiagnosticStep, ResultType } from '../types';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({ isOpen, onClose }) => {
  const [state, setState] = useState<DiagnosticState>({
    step: DiagnosticStep.INTRO,
    score: 0,
    answers: {},
    leadInfo: { firstName: '', email: '' }
  });
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setState({
        step: DiagnosticStep.INTRO,
        score: 0,
        answers: {},
        leadInfo: { firstName: '', email: '' }
      });
    }
  }, [isOpen]);

  const handleAnswer = (key: keyof typeof state.answers, value: string, points: number) => {
    setState(prev => ({
      ...prev,
      score: prev.score + points,
      answers: { ...prev.answers, [key]: value }
    }));
    
    // Auto-advance logic
    setTimeout(() => {
      switch (state.step) {
        case DiagnosticStep.Q1_IDENTITY: setStep(DiagnosticStep.Q2_ASSETS); break;
        case DiagnosticStep.Q2_ASSETS: setStep(DiagnosticStep.Q3_PIPELINE); break;
        case DiagnosticStep.Q3_PIPELINE: setStep(DiagnosticStep.Q4_ARCHITECTURE); break;
        case DiagnosticStep.Q4_ARCHITECTURE: setStep(DiagnosticStep.Q5_VALUATION); break;
        case DiagnosticStep.Q5_VALUATION: setStep(DiagnosticStep.Q6_URGENCY); break;
        case DiagnosticStep.Q6_URGENCY: setStep(DiagnosticStep.Q7_METHODOLOGY); break;
        case DiagnosticStep.Q7_METHODOLOGY: setStep(DiagnosticStep.LEAD_CAPTURE); break;
        default: break;
      }
    }, 250);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep(DiagnosticStep.ANALYZING);
    
    // Simulate short delay before showing results
    setIsLoadingAI(true);
    setTimeout(() => {
        setState(prev => ({ ...prev, step: DiagnosticStep.RESULT, aiAnalysis: "Market analysis complete. Please consult agent." }));
        setIsLoadingAI(false);
    }, 1500); // 1.5 second delay to simulate analysis
  };

  const setStep = (step: DiagnosticStep) => setState(prev => ({ ...prev, step }));

  if (!isOpen) return null;

  const getResultType = () => {
    if (state.score >= 75) return ResultType.HIGH_POTENTIAL;
    if (state.score >= 40) return ResultType.LEVERAGE_GAP;
    return ResultType.EXPOSURE_RISK;
  };

  const getResultDescription = () => {
      const type = getResultType();
      if (type === ResultType.HIGH_POTENTIAL) return "Focus on maximizing existing leverage and securing long-term equity.";
      if (type === ResultType.LEVERAGE_GAP) return "Focus on the lowest-scoring pillar (Pipeline Velocity or Brand Positioning).";
      return "Critical gaps in narrative and strategy. Immediate asset overhaul required.";
  };

  // Progress Calculation (7 Questions)
  const totalSteps = 7;
  const currentStepNum = Object.keys(DiagnosticStep).indexOf(state.step) - Object.keys(DiagnosticStep).indexOf(DiagnosticStep.Q1_IDENTITY) + 1;
  const progress = Math.max(0, Math.min(100, (currentStepNum / totalSteps) * 100));
  const showProgress = state.step.startsWith('Q');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-oxford/95 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-bone border border-oxford shadow-2xl overflow-hidden flex flex-col min-h-[500px]">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-oxford/10 bg-white/50">
          <div className="font-mono text-xs text-oxford/60 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-signal rounded-full"></span>
            Career Capital Diagnostic
          </div>
          <button onClick={onClose} className="text-oxford hover:text-signal transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        {showProgress && (
            <div className="w-full h-1 bg-oxford/10">
                <div 
                    className="h-full bg-signal transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        )}

        {/* Content Area */}
        <div className="flex-grow flex flex-col justify-center p-8 md:p-12 relative">
          
          {/* INTRO */}
          {state.step === DiagnosticStep.INTRO && (
            <div className="space-y-8 animate-fadeIn text-center md:text-left">
              <h2 className="font-serif text-4xl md:text-5xl text-oxford font-bold leading-tight">
                Assess Your <br/> Market Leverage.
              </h2>
              <div className="w-16 h-1 bg-signal md:mx-0 mx-auto"></div>
              <p className="font-mono text-sm text-oxford/70 max-w-lg leading-relaxed md:mx-0 mx-auto">
                This diagnostic evaluates your career assets against current market protocols. 
                7 Questions. Clinical Analysis. Confidential.
              </p>
              <div className="pt-4">
                <Button onClick={() => setStep(DiagnosticStep.Q1_IDENTITY)}>
                  Initialize Audit
                </Button>
              </div>
            </div>
          )}

          {/* Q1: IDENTITY */}
          {state.step === DiagnosticStep.Q1_IDENTITY && (
            <div className="space-y-8 animate-fadeIn">
              <div className="font-mono text-signal text-xs uppercase tracking-widest">Pillar 1: Identity</div>
              <h3 className="font-serif text-3xl md:text-4xl text-oxford leading-tight">
                How is your value currently defined in the market?
              </h3>
              <div className="grid gap-4">
                <button 
                  onClick={() => handleAnswer('identity', 'Task-Based', 0)}
                  className="p-6 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group"
                >
                  <span className="font-bold font-serif text-xl block mb-2 text-oxford group-hover:text-signal">Task-Based</span>
                  <span className="font-mono text-xs text-oxford/50">Defined by job description, hours, and inputs.</span>
                </button>
                <button 
                  onClick={() => handleAnswer('identity', 'Outcome-Based', 20)}
                  className="p-6 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group"
                >
                   <span className="font-bold font-serif text-xl block mb-2 text-oxford group-hover:text-signal">Outcome-Based</span>
                   <span className="font-mono text-xs text-oxford/50">Defined by ROI, strategic impact, and commercial results.</span>
                </button>
              </div>
            </div>
          )}

          {/* Q2: ASSETS */}
          {state.step === DiagnosticStep.Q2_ASSETS && (
            <div className="space-y-8 animate-fadeIn">
              <div className="font-mono text-signal text-xs uppercase tracking-widest">Pillar 4: Brand Assets</div>
              <h3 className="font-serif text-3xl md:text-4xl text-oxford leading-tight">
                When was the last time your core assets were strategically overhauled?
              </h3>
              <div className="grid gap-4">
                <button 
                  onClick={() => handleAnswer('assets', 'Reactive', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Reactive <span className="block font-mono text-xs font-normal text-oxford/50 mt-1">Only when job hunting.</span>
                </button>
                <button 
                  onClick={() => handleAnswer('assets', 'Maintenance', 10)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Maintenance <span className="block font-mono text-xs font-normal text-oxford/50 mt-1">Periodic minor updates.</span>
                </button>
                <button 
                  onClick={() => handleAnswer('assets', 'Strategic', 20)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Strategic <span className="block font-mono text-xs font-normal text-oxford/50 mt-1">Full narrative alignment annually.</span>
                </button>
              </div>
            </div>
          )}

          {/* Q3: PIPELINE */}
          {state.step === DiagnosticStep.Q3_PIPELINE && (
            <div className="space-y-8 animate-fadeIn">
              <div className="font-mono text-signal text-xs uppercase tracking-widest">Pillar 5: Pipeline</div>
              <h3 className="font-serif text-3xl md:text-4xl text-oxford leading-tight">
                How do you currently generate new opportunities?
              </h3>
              <div className="grid gap-4">
                <button 
                  onClick={() => handleAnswer('pipeline', 'Job Boards', 0)}
                  className="p-6 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group"
                >
                   <span className="font-bold font-serif text-xl block mb-2 text-oxford group-hover:text-signal">Job Boards</span>
                   <span className="font-mono text-xs text-oxford/50">Applying to public listings (Reactive).</span>
                </button>
                <button 
                  onClick={() => handleAnswer('pipeline', 'Systematic Outreach', 20)}
                  className="p-6 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group"
                >
                   <span className="font-bold font-serif text-xl block mb-2 text-oxford group-hover:text-signal">Systematic Outreach</span>
                   <span className="font-mono text-xs text-oxford/50">Targeting decision makers directly (Proactive).</span>
                </button>
              </div>
            </div>
          )}

           {/* Q4: ARCHITECTURE */}
           {state.step === DiagnosticStep.Q4_ARCHITECTURE && (
            <div className="space-y-8 animate-fadeIn">
              <div className="font-mono text-signal text-xs uppercase tracking-widest">Pillar 7: Architecture</div>
              <h3 className="font-serif text-3xl md:text-4xl text-oxford leading-tight">
                Do you have a defined architectural plan for the next 3–5 years?
              </h3>
              <div className="grid gap-4">
                <button 
                  onClick={() => handleAnswer('architecture', 'No', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  No
                </button>
                <button 
                  onClick={() => handleAnswer('architecture', 'Vague', 10)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Vague
                </button>
                <button 
                  onClick={() => handleAnswer('architecture', 'Architected', 20)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Architected
                </button>
              </div>
            </div>
          )}

           {/* Q5: VALUATION */}
           {state.step === DiagnosticStep.Q5_VALUATION && (
            <div className="space-y-8 animate-fadeIn">
              <div className="font-mono text-signal text-xs uppercase tracking-widest">Market Valuation</div>
              <h3 className="font-serif text-3xl md:text-4xl text-oxford leading-tight">
                What is your current Total Compensation?
              </h3>
              <div className="font-mono text-xs text-oxford/50 uppercase mb-4">Base + Bonus + Equity</div>
              <div className="grid gap-4">
                <button 
                  onClick={() => handleAnswer('valuation', 'Under $100k', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Under $100k
                </button>
                <button 
                  onClick={() => handleAnswer('valuation', '$100k–$400k', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  $100k – $400k
                </button>
                <button 
                  onClick={() => handleAnswer('valuation', '$400k+', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  $400k+
                </button>
              </div>
            </div>
          )}

          {/* Q6: URGENCY */}
          {state.step === DiagnosticStep.Q6_URGENCY && (
            <div className="space-y-8 animate-fadeIn">
              <div className="font-mono text-signal text-xs uppercase tracking-widest">Timeline</div>
              <h3 className="font-serif text-3xl md:text-4xl text-oxford leading-tight">
                What is your primary timeline?
              </h3>
              <div className="grid gap-4">
                <button 
                  onClick={() => handleAnswer('urgency', 'Immediate', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Immediate
                </button>
                <button 
                  onClick={() => handleAnswer('urgency', 'Active', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Active
                </button>
                <button 
                  onClick={() => handleAnswer('urgency', 'Passive', 0)}
                  className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                >
                  Passive
                </button>
              </div>
            </div>
          )}

          {/* Q7: METHODOLOGY */}
          {state.step === DiagnosticStep.Q7_METHODOLOGY && (
            <div className="space-y-8 animate-fadeIn">
              <div className="font-mono text-signal text-xs uppercase tracking-widest">Methodology Benchmark</div>
              <h3 className="font-serif text-3xl md:text-4xl text-oxford leading-tight">
                How have you managed your job searches in the past?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Alone', 'Ad-Hoc Help', 'Coached', 'Represented'].map((opt) => (
                    <button 
                    key={opt}
                    onClick={() => handleAnswer('methodology', opt, 0)}
                    className="p-5 border border-oxford/20 hover:border-signal hover:bg-white text-left transition-all group font-serif text-xl font-bold text-oxford hover:text-signal"
                    >
                    {opt}
                    </button>
                ))}
              </div>
            </div>
          )}

          {/* LEAD CAPTURE GATE */}
          {state.step === DiagnosticStep.LEAD_CAPTURE && (
            <div className="space-y-8 animate-fadeIn max-w-lg mx-auto w-full">
                <div className="text-center space-y-4">
                    <Lock className="w-12 h-12 text-signal mx-auto mb-4" />
                    <h3 className="font-serif text-3xl text-oxford font-bold">
                        One last step to receive your personalized diagnosis.
                    </h3>
                </div>
                
                <form onSubmit={handleLeadSubmit} className="space-y-6 bg-white p-8 border border-oxford/10 shadow-sm">
                    <div className="space-y-2">
                        <label className="font-mono text-xs uppercase text-oxford/60">First Name</label>
                        <input 
                            type="text" 
                            required
                            className="w-full bg-bone border-b border-oxford/20 p-3 font-serif focus:outline-none focus:border-signal"
                            onChange={(e) => setState(prev => ({...prev, leadInfo: {...prev.leadInfo, firstName: e.target.value}}))}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="font-mono text-xs uppercase text-oxford/60">Email Address</label>
                        <input 
                            type="email" 
                            required
                            className="w-full bg-bone border-b border-oxford/20 p-3 font-serif focus:outline-none focus:border-signal"
                            onChange={(e) => setState(prev => ({...prev, leadInfo: {...prev.leadInfo, email: e.target.value}}))}
                        />
                    </div>
                    
                    <div className="pt-2">
                        <Button type="submit" className="w-full">Get My Diagnosis</Button>
                    </div>
                    
                    <p className="font-mono text-[10px] text-oxford/40 text-center leading-relaxed">
                        Your data is confidential and will only be used by Rep. to deliver your personalized diagnosis and service options. We protect your privacy.
                    </p>
                </form>
            </div>
          )}

          {/* ANALYZING */}
          {state.step === DiagnosticStep.ANALYZING && (
            <div className="flex flex-col items-center justify-center space-y-6 text-center animate-pulse py-12">
              <Loader2 size={48} className="animate-spin text-signal" />
              <div className="font-mono text-sm tracking-widest uppercase">Processing Diagnostics...</div>
            </div>
          )}

          {/* RESULTS */}
          {state.step === DiagnosticStep.RESULT && (
            <div className="space-y-8 animate-slideUp">
              <div className="border-l-4 border-signal pl-8 py-4">
                <div className="font-mono text-oxford/50 text-xs uppercase tracking-widest mb-2">Final Diagnosis</div>
                <h2 className="font-serif text-4xl md:text-5xl text-oxford font-bold mb-4 leading-tight">
                  {getResultType()}
                </h2>
                <p className="font-mono text-sm text-oxford/70 max-w-lg">
                    {getResultDescription()}
                </p>
              </div>

              {/* AI VERDICT */}
              <div className="p-8 bg-oxford text-bone">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 bg-signal rounded-full animate-pulse"></div>
                  <h4 className="font-mono text-xs uppercase font-bold tracking-wider opacity-80">Strategic Verdict</h4>
                </div>
                {isLoadingAI ? (
                    <div className="flex items-center gap-3 text-bone/50 font-mono text-xs">
                        <Loader2 size={16} className="animate-spin"/> Decrypting strategy...
                    </div>
                ) : (
                    <p className="font-serif italic text-lg md:text-xl leading-relaxed opacity-90">
                      "{state.aiAnalysis}"
                    </p>
                )}
              </div>

              <div className="pt-4 flex justify-center md:justify-start">
                <Button onClick={() => window.location.href = '#contact'}>
                  Review Your Results with a Strategist
                </Button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
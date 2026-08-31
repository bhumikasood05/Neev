import React, { useState, useRef } from 'react';
import { Upload, FileText, Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { DEMO_OFFER_RAW_TEXT } from '../../data/demoScenario';
import { StepHeader } from '../common/StepHeader';

interface OfferInputViewProps {
  onAnalyze: (offerText: string, isDemo: boolean) => void;
  onLoadDemoDirectly: () => void;
}

export const OfferInputView: React.FC<OfferInputViewProps> = ({
  onAnalyze,
  onLoadDemoDirectly,
}) => {
  const [activeTab, setActiveTab] = useState<'demo' | 'paste' | 'upload'>('demo');
  const [pastedText, setPastedText] = useState<string>(DEMO_OFFER_RAW_TEXT);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (content) {
        setPastedText(content);
        setActiveTab('paste');
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyzeClick = () => {
    if (activeTab === 'demo') {
      onLoadDemoDirectly();
    } else {
      onAnalyze(pastedText, false);
    }
  };

  return (
    <div id="view-offer-input" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
      <StepHeader
        step="Step 1 of 8"
        title="What are you considering?"
        subtitle="Give Neev the financial offer you're evaluating. We'll extract the core terms and test them against your real situation."
      />

      {/* Input Mode Selector */}
      <div className="flex border-b border-slate-200 gap-6 text-sm font-semibold">
        <button
          id="tab-demo-offer"
          onClick={() => {
            setActiveTab('demo');
            setPastedText(DEMO_OFFER_RAW_TEXT);
          }}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'demo'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-400 hover:text-slate-700'
          }`}
        >
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Use Demo Offer (Recommended)</span>
        </button>

        <button
          id="tab-paste-text"
          onClick={() => setActiveTab('paste')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'paste'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-400 hover:text-slate-700'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Paste Offer Text</span>
        </button>

        <button
          id="tab-upload-doc"
          onClick={() => setActiveTab('upload')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
            activeTab === 'upload'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-400 hover:text-slate-700'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Tab 1: Demo Offer Card */}
      {activeTab === 'demo' && (
        <div className="card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold uppercase tracking-wider">
                Demo Mode
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Fictional offer created for live presentation
              </span>
            </div>
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Ready to parse
            </span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 font-mono text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
            {DEMO_OFFER_RAW_TEXT}
          </div>

          <div className="p-3.5 bg-blue-50/60 rounded-lg border border-blue-100 text-xs text-blue-900 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <p>
              This fictional endowment proposal promises ₹6,00,000 maturity for ₹2,500/month across a 15-year term. Neev will extract what is stated versus what is actually guaranteed.
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Paste Offer Text */}
      {activeTab === 'paste' && (
        <div className="card rounded-2xl p-6 space-y-4">
          <label htmlFor="textarea-offer-text" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Paste sales proposal, brochure text, or advisor message
          </label>
          <textarea
            id="textarea-offer-text"
            rows={8}
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste raw text here (e.g. 'Invest ₹2,500/month for 10 years, get ₹6,00,000 at 15 years with 10% returns...')"
            className="w-full p-4 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent font-mono"
          />
          <p className="text-xs text-slate-500">
            Neev's deterministic extraction engine extracts monthly premiums, policy term, payout projections, and identifies missing contract disclosures.
          </p>
        </div>
      )}

      {/* Tab 3: Upload Document */}
      {activeTab === 'upload' && (
        <div className="card rounded-2xl p-6 space-y-4">
          <div
            id="dropzone-offer-doc"
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-emerald-600 bg-emerald-50/50'
                : 'border-slate-300 hover:border-slate-400 bg-slate-50/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.pdf,.csv,.json"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
            />
            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-800">
              Click to select or drag and drop offer brochure
            </p>
            <p className="text-xs text-slate-500 mt-1">Supports TXT, PDF excerpts, or text files</p>
            {uploadedFileName && (
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs rounded-full font-medium border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Uploaded: {uploadedFileName}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CTA Button */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-slate-500">
          No personal data is sent to external advertising networks.
        </span>
        <button
          id="btn-analyze-offer"
          onClick={handleAnalyzeClick}
          className="btn-primary px-7 py-3.5 rounded-xl font-semibold text-sm flex items-center gap-2 group cursor-pointer"
        >
          <span>Analyze this offer</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

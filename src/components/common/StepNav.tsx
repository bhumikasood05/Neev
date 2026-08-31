import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

interface StepNavProps {
  onBack: () => void;
  backLabel: string;
  onNext: () => void;
  nextLabel: string;
}

export const StepNav: React.FC<StepNavProps> = ({ onBack, backLabel, onNext, nextLabel }) => {
  return (
    <div className="flex items-center justify-between gap-3 pt-4">
      <button
        onClick={onBack}
        className="btn-ghost px-5 py-2.5 rounded-full font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{backLabel}</span>
      </button>

      <button
        onClick={onNext}
        className="btn-primary px-7 py-3.5 rounded-full font-semibold text-sm flex items-center gap-2 group cursor-pointer"
      >
        <span>{nextLabel}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

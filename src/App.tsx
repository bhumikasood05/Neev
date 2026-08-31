import React, { useState } from 'react';
import {
  StepId,
  FinancialOffer,
  UserFinancialContext,
  SimulationState,
  VerificationQuestion,
  WhyExplanation,
} from './types';
import {
  DEMO_OFFER_SECURE_FUTURE,
  DEMO_USER_PRIYA,
  DEMO_VERIFICATION_QUESTIONS,
} from './data/demoScenario';
import { extractTermsFromText } from './engine/extractor';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { WhyModal } from './components/common/WhyModal';
import { LandingView } from './components/steps/LandingView';
import { OfferInputView } from './components/steps/OfferInputView';
import { ExtractedTermsView } from './components/steps/ExtractedTermsView';
import { FinancialContextView } from './components/steps/FinancialContextView';
import { KnownUnknownView } from './components/steps/KnownUnknownView';
import { DecisionReadinessView } from './components/steps/DecisionReadinessView';
import { RiskTradeoffView } from './components/steps/RiskTradeoffView';
import { ScenarioSimulatorView } from './components/steps/ScenarioSimulatorView';
import { VerificationQuestionsView } from './components/steps/VerificationQuestionsView';
import { DecisionBriefView } from './components/steps/DecisionBriefView';
import { ScamCheckView } from './components/steps/ScamCheckView';

export default function App() {
  // Navigation state
  const [currentStep, setCurrentStep] = useState<StepId>('landing');

  // Core Data State
  const [offer, setOffer] = useState<FinancialOffer>(DEMO_OFFER_SECURE_FUTURE);
  const [user, setUser] = useState<UserFinancialContext>(DEMO_USER_PRIYA);
  const [questions, setQuestions] = useState<VerificationQuestion[]>(DEMO_VERIFICATION_QUESTIONS);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);

  // Scenario Simulator Live State
  const [simulation, setSimulation] = useState<SimulationState>({
    debtInterestRate: null,
    monthlyIncome: 15000,
    currentSavings: 3000,
    monthlyPremium: 2500,
  });

  // Explainability Modal State
  const [whyExplanation, setWhyExplanation] = useState<WhyExplanation | null>(null);

  // Handlers
  const handleLoadDemoScenario = () => {
    setOffer(DEMO_OFFER_SECURE_FUTURE);
    setUser(DEMO_USER_PRIYA);
    setQuestions(DEMO_VERIFICATION_QUESTIONS);
    setSimulation({
      debtInterestRate: null,
      monthlyIncome: 15000,
      currentSavings: 3000,
      monthlyPremium: 2500,
    });
    setIsDemoMode(true);
    setCurrentStep('terms');
  };

  const handleReset = () => {
    setOffer(DEMO_OFFER_SECURE_FUTURE);
    setUser(DEMO_USER_PRIYA);
    setQuestions(DEMO_VERIFICATION_QUESTIONS);
    setSimulation({
      debtInterestRate: null,
      monthlyIncome: 15000,
      currentSavings: 3000,
      monthlyPremium: 2500,
    });
    setCurrentStep('landing');
  };

  const handleAnalyzeOffer = (rawText: string, isDemo: boolean) => {
    const extracted = extractTermsFromText(rawText);
    setOffer(extracted);
    setSimulation((prev) => ({
      ...prev,
      monthlyPremium: extracted.monthlyPremium,
    }));
    setCurrentStep('terms');
  };

  const handleResetSimulation = () => {
    setSimulation({
      debtInterestRate: user.debtInterestRate,
      monthlyIncome: user.monthlyIncome,
      currentSavings: user.currentSavings,
      monthlyPremium: offer.monthlyPremium,
    });
  };

  const handleToggleQuestionVerified = (id: string) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, verifiedStatus: !q.verifiedStatus } : q))
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main App Header */}
      <Header
        currentStep={currentStep}
        onSelectStep={(step) => setCurrentStep(step)}
        onLoadDemo={handleLoadDemoScenario}
        onReset={handleReset}
        isDemoMode={isDemoMode}
      />

      {/* Main Dynamic View Content */}
      <main className="flex-1 w-full">
        {currentStep === 'landing' && (
          <LandingView
            onStart={() => setCurrentStep('offer')}
            onLoadDemo={handleLoadDemoScenario}
            onOpenScamCheck={() => setCurrentStep('scam')}
          />
        )}

        {currentStep === 'scam' && (
          <ScamCheckView onBack={() => setCurrentStep('landing')} />
        )}

        {currentStep === 'offer' && (
          <OfferInputView
            onAnalyze={handleAnalyzeOffer}
            onLoadDemoDirectly={handleLoadDemoScenario}
          />
        )}

        {currentStep === 'terms' && (
          <ExtractedTermsView
            offer={offer}
            onNext={() => setCurrentStep('context')}
            onBack={() => setCurrentStep('offer')}
          />
        )}

        {currentStep === 'context' && (
          <FinancialContextView
            context={user}
            onChange={(updated) => {
              setUser(updated);
              setSimulation((prev) => ({
                ...prev,
                monthlyIncome: updated.monthlyIncome,
                currentSavings: updated.currentSavings,
                debtInterestRate: updated.debtInterestRate,
              }));
            }}
            onNext={() => setCurrentStep('known_unknown')}
            onBack={() => setCurrentStep('terms')}
          />
        )}

        {currentStep === 'known_unknown' && (
          <KnownUnknownView
            offer={offer}
            user={{
              ...user,
              monthlyIncome: simulation.monthlyIncome,
              currentSavings: simulation.currentSavings,
            }}
            onNext={() => setCurrentStep('readiness')}
            onBack={() => setCurrentStep('context')}
            onOpenWhy={(explanation) => setWhyExplanation(explanation)}
          />
        )}

        {currentStep === 'readiness' && (
          <DecisionReadinessView
            offer={offer}
            user={{
              ...user,
              monthlyIncome: simulation.monthlyIncome,
              currentSavings: simulation.currentSavings,
            }}
            simulationDebtRate={simulation.debtInterestRate}
            onNext={() => setCurrentStep('risks')}
            onBack={() => setCurrentStep('known_unknown')}
          />
        )}

        {currentStep === 'risks' && (
          <RiskTradeoffView
            offer={offer}
            user={{
              ...user,
              monthlyIncome: simulation.monthlyIncome,
              currentSavings: simulation.currentSavings,
            }}
            simulationDebtRate={simulation.debtInterestRate}
            onNext={() => setCurrentStep('simulator')}
            onBack={() => setCurrentStep('readiness')}
            onOpenWhy={(explanation) => setWhyExplanation(explanation)}
          />
        )}

        {currentStep === 'simulator' && (
          <ScenarioSimulatorView
            offer={offer}
            user={user}
            simulation={simulation}
            onSimulationChange={(updated) => setSimulation(updated)}
            onResetSimulation={handleResetSimulation}
            onNext={() => setCurrentStep('verify')}
            onBack={() => setCurrentStep('risks')}
            onOpenWhy={(explanation) => setWhyExplanation(explanation)}
          />
        )}

        {currentStep === 'verify' && (
          <VerificationQuestionsView
            questions={questions}
            onToggleVerified={handleToggleQuestionVerified}
            onNext={() => setCurrentStep('brief')}
            onBack={() => setCurrentStep('simulator')}
          />
        )}

        {currentStep === 'brief' && (
          <DecisionBriefView
            offer={offer}
            user={user}
            simulation={simulation}
            questions={questions}
            onBackToSimulator={() => setCurrentStep('simulator')}
            onRestart={handleReset}
            onOpenWhy={(explanation) => setWhyExplanation(explanation)}
          />
        )}
      </main>

      {/* Persistent Disclaimer & Trust Footer */}
      <Footer />

      {/* Transparent "Why?" Explainability Modal */}
      <WhyModal
        explanation={whyExplanation}
        onClose={() => setWhyExplanation(null)}
      />
    </div>
  );
}

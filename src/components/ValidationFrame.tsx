import React, { useState } from 'react';
import { Lightbulb, Target, Users, DollarSign, Brain, Rocket } from 'lucide-react';
import { ProgressIndicator } from './ProgressIndicator';
import { IdeaInput } from './IdeaInput';
import { ValidationReport } from './ValidationReport';
import { MVPScoper } from './MVPScoper';
import { FirstDollarBlueprint } from './FirstDollarBlueprint';
import type { IdeaSubmission } from '../types';

export function ValidationFrame() {
  const [currentStep, setCurrentStep] = useState(0);
  const [ideaData, setIdeaData] = useState<Partial<IdeaSubmission>>({});
  
  const steps = [
    { icon: Lightbulb, title: 'Your Idea', description: 'Tell us about your business idea' },
    { icon: Target, title: 'The Problem', description: 'What problem does it solve?' },
    { icon: Users, title: 'Target Audience', description: 'Who are your ideal customers?' },
    { icon: DollarSign, title: 'Value Proposition', description: 'Why would they pay?' },
    { icon: Brain, title: 'Validation Report', description: 'AI-powered analysis' },
    { icon: Rocket, title: 'MVP & Strategy', description: 'Build your launch plan' },
  ];

  const handleStepComplete = (data: Partial<IdeaSubmission>) => {
    setIdeaData(prev => ({ ...prev, ...data }));
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
      case 1:
      case 2:
      case 3:
        return (
          <IdeaInput
            step={currentStep}
            data={ideaData}
            onComplete={handleStepComplete}
            onBack={currentStep > 0 ? handleBack : undefined}
          />
        );
      case 4:
        return (
          <ValidationReport
            data={ideaData}
            onContinue={(data) => handleStepComplete(data)}
            onBack={handleBack}
          />
        );
      case 5:
        return (
          <div className="space-y-6">
            <MVPScoper data={ideaData} />
            <FirstDollarBlueprint data={ideaData} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="frame-container p-6 w-full max-w-2xl">
      <ProgressIndicator currentStep={currentStep} totalSteps={steps.length} />
      
      <div className="mt-6 mb-8">
        <div className="flex items-center space-x-3 mb-2">
          {React.createElement(steps[currentStep].icon, {
            className: "w-6 h-6 text-accent"
          })}
          <h2 className="text-xl font-semibold text-accent">
            {steps[currentStep].title}
          </h2>
        </div>
        <p className="text-muted-foreground">
          {steps[currentStep].description}
        </p>
      </div>

      {renderCurrentStep()}
    </div>
  );
}
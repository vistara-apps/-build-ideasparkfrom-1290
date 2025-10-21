import React, { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import type { IdeaSubmission } from '../types';

interface IdeaInputProps {
  step: number;
  data: Partial<IdeaSubmission>;
  onComplete: (data: Partial<IdeaSubmission>) => void;
  onBack?: () => void;
}

const stepConfig = [
  {
    key: 'ideaDescription',
    placeholder: 'Describe your business idea in a few sentences...',
    label: 'Business Idea',
    example: 'e.g., A platform that connects freelance dog walkers with busy pet owners'
  },
  {
    key: 'problemStatement',
    placeholder: 'What specific problem does your idea solve?',
    label: 'Problem Statement',
    example: 'e.g., Pet owners struggle to find reliable, affordable dog walking services'
  },
  {
    key: 'targetAudience',
    placeholder: 'Who are your ideal customers?',
    label: 'Target Audience',
    example: 'e.g., Urban professionals aged 25-45 who own dogs but work long hours'
  },
  {
    key: 'valueProposition',
    placeholder: 'Why would they pay for your solution?',
    label: 'Value Proposition',
    example: 'e.g., Peace of mind, convenience, and trusted care for their pets'
  }
];

export function IdeaInput({ step, data, onComplete, onBack }: IdeaInputProps) {
  const config = stepConfig[step];
  const [input, setInput] = useState(data[config.key as keyof IdeaSubmission] || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onComplete({ [config.key]: input.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-accent mb-2">
          {config.label}
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={config.placeholder}
          className="w-full p-3 border rounded-lg resize-none focus:ring-2 focus:ring-accent focus:border-transparent"
          style={{ borderColor: 'rgb(214, 220, 234)' }}
          rows={4}
          required
        />
        <p className="text-sm text-muted-foreground mt-1">
          {config.example}
        </p>
      </div>

      <div className="flex justify-between">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="frame-button frame-button-secondary flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        ) : (
          <div />
        )}
        
        <button
          type="submit"
          disabled={!input.trim()}
          className="frame-button frame-button-primary flex items-center space-x-2 disabled:opacity-50"
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
import React, { useState, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Brain, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { generateValidationReport } from '../services/aiService';
import type { IdeaSubmission, ValidationReport as ValidationReportType } from '../types';

interface ValidationReportProps {
  data: Partial<IdeaSubmission>;
  onContinue: (data: Partial<IdeaSubmission>) => void;
  onBack: () => void;
}

export function ValidationReport({ data, onContinue, onBack }: ValidationReportProps) {
  const [report, setReport] = useState<ValidationReportType | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFullReport, setShowFullReport] = useState(false);
  const { createSession } = usePaymentContext();

  useEffect(() => {
    generateReport();
  }, []);

  const generateReport = async () => {
    try {
      setLoading(true);
      const validationReport = await generateValidationReport(data);
      setReport(validationReport);
    } catch (error) {
      console.error('Error generating report:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGetFullReport = async () => {
    try {
      await createSession();
      setShowFullReport(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (score >= 60) return <TrendingUp className="w-5 h-5 text-yellow-600" />;
    return <AlertCircle className="w-5 h-5 text-red-600" />;
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-muted-foreground">Analyzing your idea...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <p className="text-muted-foreground">Failed to generate report. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-primary p-6 rounded-lg border" style={{ borderColor: 'rgb(214, 220, 234)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center space-x-2">
            <Brain className="w-5 h-5" />
            <span>Idea Viability Score</span>
          </h3>
          <div className="flex items-center space-x-2">
            {getScoreIcon(report.viabilityScore)}
            <span className={`text-2xl font-bold ${getScoreColor(report.viabilityScore)}`}>
              {report.viabilityScore}/100
            </span>
          </div>
        </div>
        
        <p className="text-muted-foreground mb-4">
          {report.summary}
        </p>

        {!showFullReport && (
          <button
            onClick={handleGetFullReport}
            className="frame-button frame-button-primary w-full"
          >
            Get Full Report ($5 USDC)
          </button>
        )}
      </div>

      {showFullReport && (
        <div className="space-y-4">
          <div className="bg-surface p-4 rounded-lg border" style={{ borderColor: 'rgb(214, 220, 234)' }}>
            <h4 className="font-medium text-accent mb-2">Strengths</h4>
            <ul className="space-y-1">
              {report.strengths.map((strength, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface p-4 rounded-lg border" style={{ borderColor: 'rgb(214, 220, 234)' }}>
            <h4 className="font-medium text-accent mb-2">Areas to Address</h4>
            <ul className="space-y-1">
              {report.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface p-4 rounded-lg border" style={{ borderColor: 'rgb(214, 220, 234)' }}>
            <h4 className="font-medium text-accent mb-2">Next Steps</h4>
            <ul className="space-y-1">
              {report.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <TrendingUp className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="frame-button frame-button-secondary flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        
        <button
          onClick={() => onContinue({ validationReport: report })}
          className="frame-button frame-button-primary flex items-center space-x-2"
        >
          <span>Define MVP</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
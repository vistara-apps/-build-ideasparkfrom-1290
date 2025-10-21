import React, { useState } from 'react';
import { Smartphone, Globe, Wrench, ArrowRight } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import type { IdeaSubmission, MVPOption } from '../types';

interface MVPScoperProps {
  data: Partial<IdeaSubmission>;
}

const mvpTypes = [
  { id: 'web-app', label: 'Web App', icon: Globe, description: 'Browser-based application' },
  { id: 'mobile-app', label: 'Mobile App', icon: Smartphone, description: 'iOS/Android application' },
  { id: 'no-code', label: 'No-Code Tool', icon: Wrench, description: 'Built with no-code platforms' },
];

export function MVPScoper({ data }: MVPScoperProps) {
  const [selectedType, setSelectedType] = useState<string>('');
  const [mvpOptions, setMvpOptions] = useState<MVPOption[]>([]);
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const generateMVPOptions = async () => {
    if (!selectedType) return;
    
    setLoading(true);
    // Simulate MVP generation with realistic options
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const options: MVPOption[] = [
      {
        id: '1',
        title: 'Landing Page + Manual Process',
        description: 'Simple website to collect customer interest, fulfill orders manually',
        effort: 'Low',
        timeline: '1-2 weeks',
        revenueModel: 'Pre-orders or deposits',
        features: ['Landing page', 'Contact form', 'Manual fulfillment']
      },
      {
        id: '2',
        title: 'Basic Platform',
        description: 'Core functionality with essential features only',
        effort: 'Medium',
        timeline: '4-8 weeks',
        revenueModel: 'Transaction fees or subscriptions',
        features: ['User registration', 'Core workflow', 'Basic payments']
      },
      {
        id: '3',
        title: 'Concierge MVP',
        description: 'Deliver service manually while appearing automated',
        effort: 'Low',
        timeline: '1 week',
        revenueModel: 'Service fees',
        features: ['Simple interface', 'Manual backend', 'Direct communication']
      }
    ];
    
    setMvpOptions(options);
    setLoading(false);
  };

  return (
    <div className="bg-surface p-6 rounded-lg border" style={{ borderColor: 'rgb(214, 220, 234)' }}>
      <h3 className="text-lg font-semibold text-accent mb-4">MVP Scoper</h3>
      
      {!selectedType && (
        <div>
          <p className="text-muted-foreground mb-4">
            What type of MVP would you prefer to build?
          </p>
          <div className="grid gap-3">
            {mvpTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-primary transition-colors"
                style={{ borderColor: 'rgb(214, 220, 234)' }}
              >
                <type.icon className="w-5 h-5 text-accent" />
                <div className="text-left">
                  <div className="font-medium">{type.label}</div>
                  <div className="text-sm text-muted-foreground">{type.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedType && !mvpOptions.length && (
        <div className="text-center">
          {!loading ? (
            <button
              onClick={generateMVPOptions}
              className="frame-button frame-button-primary"
            >
              Generate MVP Options
            </button>
          ) : (
            <div>
              <div className="animate-spin w-6 h-6 border-2 border-accent border-t-transparent rounded-full mx-auto mb-2"></div>
              <p className="text-muted-foreground">Generating MVP options...</p>
            </div>
          )}
        </div>
      )}

      {mvpOptions.length > 0 && (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Here are 3 lean MVP options for your {mvpTypes.find(t => t.id === selectedType)?.label}:
          </p>
          
          {mvpOptions.map((option) => (
            <div key={option.id} className="border rounded-lg p-4" style={{ borderColor: 'rgb(214, 220, 234)' }}>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-accent">{option.title}</h4>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  option.effort === 'Low' ? 'bg-green-100 text-green-800' :
                  option.effort === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {option.effort} Effort
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3">{option.description}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Timeline:</span> {option.timeline}
                </div>
                <div>
                  <span className="font-medium">Revenue:</span> {option.revenueModel}
                </div>
              </div>
              
              <div className="mt-3">
                <span className="font-medium text-sm">Key Features:</span>
                <ul className="text-sm text-muted-foreground mt-1">
                  {option.features.map((feature, index) => (
                    <li key={index}>• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
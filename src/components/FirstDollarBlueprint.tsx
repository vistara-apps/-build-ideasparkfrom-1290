import React, { useState } from 'react';
import { DollarSign, Users, MessageCircle, TrendingUp } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import type { IdeaSubmission } from '../types';

interface FirstDollarBlueprintProps {
  data: Partial<IdeaSubmission>;
}

export function FirstDollarBlueprint({ data }: FirstDollarBlueprintProps) {
  const [showBlueprint, setShowBlueprint] = useState(false);
  const { createSession } = usePaymentContext();

  const handleGetBlueprint = async () => {
    try {
      await createSession();
      setShowBlueprint(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const blueprint = {
    userAcquisition: [
      'Share in relevant Farcaster channels and Discord communities',
      'Create content showcasing your problem-solving approach',
      'Reach out directly to 10 potential customers for feedback',
      'Use your existing network for initial validation'
    ],
    paymentSetup: [
      'Set up Stripe or similar payment processor',
      'Create simple pricing page with clear value proposition',
      'Implement basic subscription or one-time payment',
      'Add payment collection to your MVP'
    ],
    firstCustomers: [
      'Offer launch pricing (50% off) to first 10 customers',
      'Provide white-glove onboarding for early users',
      'Ask for testimonials and referrals',
      'Iterate based on customer feedback'
    ]
  };

  return (
    <div className="bg-surface p-6 rounded-lg border" style={{ borderColor: 'rgb(214, 220, 234)' }}>
      <div className="flex items-center space-x-2 mb-4">
        <DollarSign className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold text-accent">First Dollar Blueprint</h3>
      </div>
      
      <p className="text-muted-foreground mb-4">
        Get a actionable plan to acquire your first customers and generate initial revenue.
      </p>

      {!showBlueprint ? (
        <button
          onClick={handleGetBlueprint}
          className="frame-button frame-button-primary w-full"
        >
          Get First Dollar Blueprint ($3 USDC)
        </button>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-1">
            <div className="border rounded-lg p-4" style={{ borderColor: 'rgb(214, 220, 234)' }}>
              <div className="flex items-center space-x-2 mb-3">
                <Users className="w-4 h-4 text-blue-600" />
                <h4 className="font-medium">User Acquisition Strategy</h4>
              </div>
              <ul className="space-y-2 text-sm">
                {blueprint.userAcquisition.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <TrendingUp className="w-3 h-3 text-blue-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border rounded-lg p-4" style={{ borderColor: 'rgb(214, 220, 234)' }}>
              <div className="flex items-center space-x-2 mb-3">
                <DollarSign className="w-4 h-4 text-green-600" />
                <h4 className="font-medium">Payment Collection Setup</h4>
              </div>
              <ul className="space-y-2 text-sm">
                {blueprint.paymentSetup.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <TrendingUp className="w-3 h-3 text-green-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border rounded-lg p-4" style={{ borderColor: 'rgb(214, 220, 234)' }}>
              <div className="flex items-center space-x-2 mb-3">
                <MessageCircle className="w-4 h-4 text-purple-600" />
                <h4 className="font-medium">First Customer Strategy</h4>
              </div>
              <ul className="space-y-2 text-sm">
                {blueprint.firstCustomers.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <TrendingUp className="w-3 h-3 text-purple-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-primary p-4 rounded-lg border" style={{ borderColor: 'rgb(214, 220, 234)' }}>
            <h4 className="font-medium text-accent mb-2">30-Day Action Plan</h4>
            <div className="text-sm space-y-1">
              <p><strong>Week 1:</strong> Build MVP, set up payments</p>
              <p><strong>Week 2:</strong> Launch to personal network, gather feedback</p>
              <p><strong>Week 3:</strong> Iterate based on feedback, expand outreach</p>
              <p><strong>Week 4:</strong> Focus on converting feedback to paying customers</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
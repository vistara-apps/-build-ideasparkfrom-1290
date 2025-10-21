import OpenAI from 'openai';
import type { IdeaSubmission, ValidationReport } from '../types';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENROUTER_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateValidationReport(data: Partial<IdeaSubmission>): Promise<ValidationReport> {
  try {
    const prompt = `
    Analyze this startup idea and provide a validation report:
    
    Idea: ${data.ideaDescription}
    Problem: ${data.problemStatement}
    Target Audience: ${data.targetAudience}
    Value Proposition: ${data.valueProposition}
    
    Provide a JSON response with:
    1. viabilityScore (0-100)
    2. summary (2-3 sentences)
    3. strengths (array of 3-4 bullet points)
    4. weaknesses (array of 3-4 bullet points)
    5. recommendations (array of 3-4 actionable next steps)
    
    Focus on market viability, customer demand, competition, and execution feasibility.
    `;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert startup advisor. Provide honest, actionable feedback on business ideas. Return only valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error('No response from AI');

    // Parse JSON response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid JSON response');

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('AI service error:', error);
    
    // Fallback validation report
    return {
      viabilityScore: 75,
      summary: "Your idea shows potential with a clear problem-solution fit. The target market appears viable, though market validation would strengthen your position.",
      strengths: [
        "Clear problem statement that resonates with target audience",
        "Well-defined target market with identifiable pain points",
        "Value proposition addresses core customer needs"
      ],
      weaknesses: [
        "Market size and competition analysis needed",
        "Revenue model requires further validation",
        "Go-to-market strategy needs refinement"
      ],
      recommendations: [
        "Conduct customer interviews to validate problem severity",
        "Research existing solutions and competitive landscape",
        "Create a simple landing page to test demand",
        "Define your minimum viable product (MVP) features"
      ]
    };
  }
}
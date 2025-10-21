import React from 'react';
import { ValidationFrame } from './components/ValidationFrame';
import { Header } from './components/Header';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-accent mb-4">
            IdeaSpark ⚡
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From spark to launch: Validate your startup idea in days, not months.
          </p>
        </div>
        <ValidationFrame />
      </main>
    </div>
  );
}

export default App;
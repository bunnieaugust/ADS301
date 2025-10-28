
import React, { useState, useCallback } from 'react';
import LearningView from './components/LearningView';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';
import { learningContent, quizQuestions } from './constants';
import { Session } from './types';

const App: React.FC = () => {
  type View = 'home' | 'learn' | 'quiz' | 'results';
  const [currentView, setCurrentView] = useState<View>('home');
  const [score, setScore] = useState(0);

  const handleQuizComplete = useCallback((finalScore: number) => {
    setScore(finalScore);
    setCurrentView('results');
  }, []);

  const handleRestart = useCallback(() => {
    setScore(0);
    setCurrentView('home');
  }, []);
  
  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold text-amber-400">Google Ads & SEO</h1>
        <h2 className="text-2xl md:text-4xl font-semibold mt-2 text-white">ADS301m Learning Hub</h2>
        <p className="mt-6 text-lg text-slate-300">
          This is an interactive learning tool based on the FPT Education course material.
          We'll start with Session 13, focusing on the core principles of Content Marketing and its impact on SEO.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => setCurrentView('learn')}
            className="px-8 py-3 bg-amber-500 text-slate-900 font-bold rounded-lg hover:bg-amber-400 transition-colors duration-300 shadow-lg text-lg"
          >
            Learn Session 13 Concepts
          </button>
          <button
            onClick={() => setCurrentView('quiz')}
            className="px-8 py-3 bg-slate-700 text-white font-bold rounded-lg hover:bg-slate-600 transition-colors duration-300 shadow-lg text-lg"
          >
            Go Straight to the Quiz
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return renderHome();
      case 'learn':
        return <LearningView session={learningContent} onStartQuiz={() => setCurrentView('quiz')} />;
      case 'quiz':
        return <QuizView questions={quizQuestions} onQuizComplete={handleQuizComplete} />;
      case 'results':
        return <ResultsView score={score} totalQuestions={quizQuestions.length} onRestart={handleRestart} />;
      default:
        return renderHome();
    }
  };

  return (
    <main className="bg-slate-900 min-h-screen antialiased">
      {renderContent()}
    </main>
  );
};

export default App;


import React, { useState, useMemo, useCallback } from 'react';
import { Question, QuestionType } from '../types';
import Card from './Card';

interface QuizViewProps {
  questions: Question[];
  onQuizComplete: (score: number) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ questions, onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);

  const handleSubmit = useCallback(() => {
    if (feedback) return; // Don't allow multiple submissions

    let isCorrect = false;
    const answer = currentQuestion.type === QuestionType.MULTIPLE_CHOICE ? selectedAnswer : inputValue.trim().toLowerCase();

    if (answer && answer === currentQuestion.correctAnswer.toLowerCase()) {
      isCorrect = true;
      setScore(prev => prev + 1);
    }
    
    setFeedback({
      correct: isCorrect,
      message: isCorrect ? 'Correct!' : `The correct answer is: ${currentQuestion.correctAnswer}`,
    });
  }, [feedback, currentQuestion, selectedAnswer, inputValue, setScore]);

  const handleNext = () => {
    setFeedback(null);
    setSelectedAnswer(null);
    setInputValue('');
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      onQuizComplete(score);
    }
  };

  const renderMultipleChoice = () => {
    const mcQuestion = currentQuestion as Extract<Question, { type: QuestionType.MULTIPLE_CHOICE }>;
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {mcQuestion.options.map(option => {
          const isSelected = selectedAnswer === option;
          let buttonClass = 'p-4 rounded-lg text-left transition-colors duration-200 w-full ';
          if (feedback) {
            if (option === mcQuestion.correctAnswer) {
              buttonClass += 'bg-green-700 text-white';
            } else if (isSelected && !feedback.correct) {
              buttonClass += 'bg-red-700 text-white';
            } else {
              buttonClass += 'bg-slate-700 text-slate-300 cursor-not-allowed';
            }
          } else {
            buttonClass += isSelected ? 'bg-amber-500 text-slate-900' : 'bg-slate-700 hover:bg-slate-600';
          }

          return (
            <button key={option} onClick={() => !feedback && setSelectedAnswer(option)} disabled={!!feedback} className={buttonClass}>
              {option}
            </button>
          );
        })}
      </div>
    );
  };
  
  const renderFillInTheBlank = () => {
    return (
      <div className="mt-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your answer here (2 words)"
          disabled={!!feedback}
          className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-white"
        />
      </div>
    );
  };
  
  return (
    <div className="container mx-auto max-w-3xl flex items-center justify-center min-h-screen p-4">
      <Card>
        <div className="mb-6">
          <p className="text-amber-400 font-bold">Question {currentQuestionIndex + 1} of {questions.length}</p>
          <h2 className="text-2xl mt-2">{currentQuestion.questionText}</h2>
        </div>
        
        {currentQuestion.type === QuestionType.MULTIPLE_CHOICE ? renderMultipleChoice() : renderFillInTheBlank()}

        {feedback && (
          <div className={`mt-6 p-4 rounded-lg text-center font-bold ${feedback.correct ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
            {feedback.message}
          </div>
        )}

        <div className="mt-8 text-center">
          {!feedback ? (
            <button 
              onClick={handleSubmit} 
              disabled={!selectedAnswer && !inputValue}
              className="px-8 py-3 bg-amber-500 text-slate-900 font-bold rounded-lg hover:bg-amber-400 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300"
            >
              Submit Answer
            </button>
          ) : (
            <button 
              onClick={handleNext} 
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-500 transition-colors duration-300"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default QuizView;

import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// Import the three separate files
import { dbmsQuestionSets } from '../data/dbmsQuiz.js';
import { dsaQuestionSets } from '../data/dsaQuiz.js';
import { cQuestionSets } from '../data/cQuiz.js';

import QuestionCard from '../components/QuestionCard';
import ProgressBar from '../components/ProgressBar';
import Timer from '../components/Timer';
import Button from '../components/Button';
import { shuffleQuestions } from '../utils/shuffleQuestions';
import './Quiz.css';

// Set to 20 minutes (total time for the whole quiz)
const QUIZ_DURATION_SECONDS = 20 * 60;

export default function Quiz() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const category = location.state?.selectedCategory || 'dbms';
  const difficulty = location.state?.selectedDifficulty || 'easy';
  const categoryName = category === 'cProgramming' ? 'C Programming' : category.toUpperCase();
  
  let questionSets = dbmsQuestionSets;
  if (category === 'dsa') {
    questionSets = dsaQuestionSets;
  } else if (category === 'cProgramming') {
    questionSets = cQuestionSets;
  }

  const [questions] = useState(() => shuffleQuestions(questionSets[difficulty] || questionSets.easy));
  const [currentIndex, setCurrentIndex] = useState(0);
  // Store all answers in an object: { 0: 'Option A', 1: 'Option C', etc. }
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_SECONDS);

  const currentQuestion = questions[currentIndex];
  // Retrieve the selected option for the current question if it exists
  const selectedOption = answers[currentIndex] || "";

  const submitQuiz = useCallback(() => {
    let finalScore = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        finalScore += 2;
      }
    });
    const review = questions.map((question, index) => ({
      id: question.id || index + 1,
      question: question.question,
      selectedAnswer: answers[index] || 'Not answered',
      correctAnswer: question.answer,
      isCorrect: answers[index] === question.answer
    }));

    navigate('/result', {
      state: {
        score: finalScore,
        total: questions.length * 2,
        category,
        difficulty,
        review
      }
    });
  }, [answers, category, difficulty, navigate, questions]);

  const handleOptionSelect = (option) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: option
    }));
  };

  const handleQuestionSelect = (questionIndex) => {
    setCurrentIndex(questionIndex);
    // Timer is NOT reset here anymore
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      submitQuiz();
    }
  };

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  useEffect(() => {
    if (timeLeft <= 0) {
      submitQuiz();
    }
  }, [timeLeft, submitQuiz]);

  return (
    <div className={`quiz-container quiz-${category}`}>
      <div className="quiz-main">
        <header className="quiz-header">
          <span className="quiz-eyebrow">{difficulty} level</span>
          <h2>{categoryName} Quiz</h2>
          <p>Choose the best answer for each question.</p>
        </header>
        
        <div className="quiz-status">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <Timer timeLeft={timeLeft} />
        </div>
        
        <ProgressBar current={currentIndex + 1} total={questions.length} />
        
        <QuestionCard 
          questionData={currentQuestion} 
          selectedOption={selectedOption}
          onSelectOption={handleOptionSelect} 
        />
        
        <div className="quiz-actions">
          <Button 
            onClick={handlePrevious} 
            disabled={currentIndex === 0}
            className="btn-secondary"
          >
            Previous
          </Button>

          <Button onClick={handleNext} disabled={!selectedOption && timeLeft > 0}>
            {currentIndex === questions.length - 1 ? "Finish" : "Next"}
          </Button>
        </div>
      </div>

      <aside className="question-navigation-panel">
        <h3>Questions</h3>
        <nav className="question-navigation" aria-label="Question navigation">
          {questions.map((question, index) => {
            const hasAnswer = Object.prototype.hasOwnProperty.call(answers, index);
            const stateClass = hasAnswer ? 'answered' : 'unanswered';
            const isActive = index === currentIndex;

            return (
              <button
                key={question.id || index}
                type="button"
                className={[
                  'question-number',
                  stateClass,
                  isActive ? 'active' : ''
                ].filter(Boolean).join(' ')}
                onClick={() => handleQuestionSelect(index)}
                aria-label={`Question ${index + 1}${hasAnswer ? ', answered' : ', not answered'}`}
                aria-current={isActive ? 'step' : undefined}
              >
                {index + 1}
              </button>
            );
          })}
        </nav>

        <div className="navigation-submit">
          <Button onClick={submitQuiz} className="submit-button">
            Submit Quiz
          </Button>
        </div>
      </aside>
    </div>
  );
}
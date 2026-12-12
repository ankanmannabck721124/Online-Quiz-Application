import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './Result.css';

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showReview, setShowReview] = useState(false);
  const { score, total, category = 'Quiz', difficulty = 'easy', review = [] } = location.state || { score: 0, total: 0, review: [] };
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const correctCount = Math.round(score / 2);
  const totalQuestions = total / 2;
  const quizName = `${category === 'cProgramming' ? 'C Programming' : category.toUpperCase()} ${difficulty.toUpperCase()}`;
  const feedback = percentage === 100
    ? 'Outstanding work. You got every question right.'
    : percentage >= 70
      ? 'Strong result. Keep practicing to make it even sharper.'
      : 'Good effort. Review the topics and try again to improve your score.';

  return (
    <main className="result-page">
      <section className="result-card" aria-labelledby="result-title">
        <div className="result-mark" aria-hidden="true">✓</div>
        <span className="result-eyebrow">{quizName} complete</span>
        <h1 id="result-title">Quiz finished</h1>
        <p className="result-feedback">{feedback}</p>

        <div className="result-score">
          <strong>{score} / {total}</strong>
          <span>{correctCount} correct out of {totalQuestions} questions</span>
        </div>

        <div className="result-summary" aria-label="Quiz summary">
          <div className="summary-pill success">
            <span className="summary-label">Correct marks</span>
            <strong>{score}</strong>
          </div>
          <div className="summary-pill danger">
            <span className="summary-label">Incorrect marks</span>
            <strong>{total - score}</strong>
          </div>
        </div>

        <Button
          className="review-toggle"
          onClick={() => setShowReview((isVisible) => !isVisible)}
        >
          {showReview ? 'Hide Review' : 'Review Answers'}
        </Button>

        {showReview && (
          <div className="result-review" aria-label="Quiz review">
            <h2>Answer Sheet</h2>
            {review.length > 0 ? (
              review.map((item, index) => (
                <article
                  key={item.id || index}
                  className={`review-item ${item.isCorrect ? 'correct' : 'incorrect'}`}
                >
                  <div className="review-header">
                    <span className="review-number">Q{index + 1}</span>
                    <span className={`review-status ${item.isCorrect ? 'success' : 'danger'}`}>
                      {item.isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>

                  <p className="review-question">{item.question}</p>
                  <p className="review-answer">
                    <strong>Your answer:</strong> {item.selectedAnswer}
                  </p>
                  {!item.isCorrect && (
                    <p className="review-answer correct-answer">
                      <strong>Correct answer:</strong> {item.correctAnswer}
                    </p>
                  )}
                </article>
              ))
            ) : (
              <p className="review-empty">No review data available.</p>
            )}
          </div>
        )}

        <div className="result-actions">
          <Button onClick={() => navigate('/quiz', { state: { selectedCategory: category, selectedDifficulty: difficulty } })}>
            Try Again
          </Button>
          <Button variant="secondary" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </div>
      </section>
    </main>
  );
}
export default function Timer({ timeLeft }) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className={timeLeft <= 60 ? 'quiz-timer urgent' : 'quiz-timer'}>
      <span>Time left</span>
      <strong>{minutes}:{seconds.toString().padStart(2, '0')}</strong>
    </div>
  );
}
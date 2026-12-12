export default function ProgressBar({ current, total }) {
  const progress = (current / total) * 100;
  
  return (
    <div className="progress-track" aria-label={`${Math.round(progress)}% complete`}>
      <div className="progress-value" style={{ width: `${progress}%` }}></div>
    </div>
  );
}
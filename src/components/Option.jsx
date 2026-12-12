export default function Option({ label, text, onSelect, isSelected }) {
  return (
    <button
      className={isSelected ? 'answer-option selected' : 'answer-option'}
      type="button"
      onClick={() => onSelect(text)}
    >
      <span className="option-letter">{label}</span>
      <span className="option-text">{text}</span>
    </button>
  );
}
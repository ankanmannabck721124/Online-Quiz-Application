import Option from './Option';

export default function QuestionCard({ questionData, selectedOption, onSelectOption }) {
  return (
    <section className="question-card">
      <h3>{questionData.question}</h3>
      <div className="options-list">
        {questionData.options.map((option, index) => (
          <Option 
            key={index} 
            label={String.fromCharCode(65 + index)}
            text={option} 
            isSelected={selectedOption === option}
            onSelect={onSelectOption} 
          />
        ))}
      </div>
    </section>
  );
}
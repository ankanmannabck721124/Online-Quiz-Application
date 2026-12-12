import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const startQuiz = (difficulty) => {
    navigate("/quiz", { state: { selectedCategory, selectedDifficulty: difficulty } });
  };

  const subjects = [
    { id: "dbms", icon: "🗄️", name: "DBMS", description: "Database Management Systems" },
    { id: "dsa", icon: "🧠", name: "DSA", description: "Data Structures & Algorithms" },
    { id: "cProgramming", icon: "💻", name: "C Programming", description: "C programming fundamentals" }
  ];

  const difficulties = [
    { id: "easy", name: "Easy", description: "Build confidence with the fundamentals." },
    { id: "medium", name: "Medium", description: "Put your understanding into practice." },
    { id: "hard", name: "Hard", description: "Take on the toughest questions." }
  ];

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="welcome-badge"> Test Your Knowledge</div>

        <h1>Welcome to the Quiz</h1>

        <p className="subtitle">
        </p>

        {!selectedCategory ? (
          <div className="quiz-grid">
            {subjects.map((subject) => (
              <div className="quiz-card" key={subject.id}>
                <div className="quiz-icon">{subject.icon}</div>
                <h2>{subject.name}</h2>
                <p>Test your knowledge of {subject.description}.</p>
                <Button onClick={() => setSelectedCategory(subject.id)}>
                  Choose Level →
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="difficulty-section">
            <Button variant="secondary" className="back-button" onClick={() => setSelectedCategory(null)}>
              ← Change Subject
            </Button>
            <h2>{subjects.find((subject) => subject.id === selectedCategory).name} Difficulty</h2>
            <div className="difficulty-grid">
              {difficulties.map((difficulty) => (
                <div className={`difficulty-card difficulty-${difficulty.id}`} key={difficulty.id}>
                  <h3>{difficulty.name}</h3>
                  <p>{difficulty.description}</p>
                  <strong>20 questions</strong>
                  <Button onClick={() => startQuiz(difficulty.id)}>Start {difficulty.name} →</Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

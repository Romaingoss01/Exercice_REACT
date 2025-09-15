import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { QUESTIONS } from './quiz'
import Bouton from './Bouton/Bouton'

function App() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizTerminé, setQuizTerminé] = useState(false);

  const question = QUESTIONS[index];

  const validerReponse = () => {
    if (selectedAnswer === question.answerId) {
      setScore(score + 1);
    }

    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1);
      setSelectedAnswer(null); // Réinitialiser la sélection
    } else {
      setQuizTerminé(true);
    }
  };


  return (
    <div style={{ padding: '20px' }}>
      {!quizTerminé ? (
        <>
          <h2>Question {index + 1}</h2>
          <p>{question.prompt}</p>

          <ul>
            {question.choices.map((choice) => (
              <li key={choice.id}>
                <label>
                  <input type="radio" name="reponse" value={choice.id} checked={selectedAnswer === choice.id} onChange={() => setSelectedAnswer(choice.id)} />
                  {choice.label}
                </label>
              </li> ))}
          </ul>
          <button onClick={validerReponse} disabled={selectedAnswer === null} >Suivante </button>
        </>
      ) : (
        <div>
          <h2>✅ Quiz terminé !</h2>
          <p>Ton score : {score} / {QUESTIONS.length}</p>
        </div>
      )}
    </div>
  );
}

export default App

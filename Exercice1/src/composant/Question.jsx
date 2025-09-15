import React, { useState } from "react"

function Question({ question, selectedAnswer, onSelect }) {
  return (
    <div>
      <h2>Question</h2>
      <p>{question.prompt}</p>
      <ul>
        {question.choices.map((choice) => (
          <li key={choice.id}>
            <label>
              <input
                type="radio"
                name="reponse"
                value={choice.id}
                checked={selectedAnswer === choice.id}
                onChange={() => onSelect(choice.id)}
              />
              {choice.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Question;
import React, { useState } from "react"

function Resultat({ score, total }) {
  return (
    <div>
      <h2>✅ Quiz terminé !</h2>
      <p>Ton score : {score} / {total}</p>
      <p>{score === total ? "🎉 Bravo, score parfait !" : "Tu peux réessayer pour t'améliorer 😄"}</p>
    </div>
  );
}

export default Resultat;
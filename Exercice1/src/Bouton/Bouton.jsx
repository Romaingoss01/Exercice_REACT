import React, { useState } from "react"

export default function Bouton(){


    const [count, setCount] = useState(1)
    const increment = () => {
        setCount(c => c + 1)
    }

    return(
        <>
        <button onClick={increment}>Suivant</button>
        </>
    )
}
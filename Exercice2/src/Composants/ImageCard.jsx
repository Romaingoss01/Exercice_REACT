import React, { useEffect, useState } from "react"
import { IMAGES } from "../data";

export default function ImageCard({ image }) {

    const [seconds, setSeconds] = useState(0);
    const [loading, setLoading] = useState(true)
    
    useEffect(() => {
        const id = setInterval(() => setSeconds(s => s + 1), 1000);
        const timeout = setTimeout(() => setLoading(false), 2000);
        return () => {
            clearInterval(id);
            clearTimeout(timeout);
        };
    },[]);


  return (
    <div className="image-card">
        {loading ? (
            <p>Chargement en cours... ({seconds}s)</p>) : 
            (
            <>
            <img src={image.url} className="dimension-image" alt={image.title} />
            <h3>{image.title}</h3>
            <p>Catégories : {image.categories}</p>
            </>
            )}
    </div>
  );
}

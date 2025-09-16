import React, { useState } from "react"
import ImageCard from "./ImageCard";

export default function ImageTab({ images }) {
    
  return (
    <div className="image-grid">
        {images.map(img => (
            <ImageCard key={img.id} image={img} />
            ))}
    </div>
    );
}


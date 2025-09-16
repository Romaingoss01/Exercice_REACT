import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { IMAGES } from './data'
import { CATEGORIES } from './data'
import BarreFiltre from './Composants/BarreFiltre'
import ImageTab from './Composants/ImageTab'

function App() {
  const [selectedCategory, setSelectedCategory] = useState("toutes");

  const filteredImages = selectedCategory === "toutes"
    ? IMAGES
    : IMAGES.filter(img => img.categories.includes(selectedCategory));

  return (
    <div>
      <h1>Galerie d'images</h1>
      <BarreFiltre categories={CATEGORIES} choisi={selectedCategory} onSelect={setSelectedCategory} />
      <ImageTab images={filteredImages} />
    </div>
  );
}

export default App;

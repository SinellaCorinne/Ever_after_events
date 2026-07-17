import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// 🎨 PALETTES MONOCHROMES - Décommenter celle que tu veux :
//import './theme-monochrome-gold.css'   // ✨ Or Champagne (Luxe) - PAR DÉFAUT
 import './theme-monochrome-rose.css'  // 💗 Rose Poudré (Romantique)
// import './theme-monochrome-sage.css'  // 🌿 Vert Sauge (Nature/Moderne)

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

# 🎨 Guide des Animations Premium - Thème Rose Luxueux

## 🌹 Nouveau Thème Rose
Le thème rose a été amélioré avec une palette inspirée par **Dior Rose** et des **Pivoines** :

### Couleurs Principales
- **Rose Nuage** (#FFF1F4) - Ultra léger
- **Rose Poudre** (#FFE1E8) - Délicat
- **Rose Bonbon** (#FFC7D6) - Doux
- **Rose Pêche** (#FFADC4) - Lumineux
- **Rose Corail** (#FF85A8) - Vibrant
- **Rose Signature** (#FF6B9D) - Principal ⭐
- **Rose Fuchsia** (#EC4899) - Intense
- **Rose Magenta** (#DB2777) - Profond
- **Rose Pourpre** (#BE185D) - Riche
- **Bordeaux Rosé** (#9F1239) - Sophistiqué

---

## ✨ Animations Disponibles

### 🎬 Animations d'Entrée

#### `.animate-fadeInUp`
Apparition depuis le bas avec fondu
```tsx
<div className="animate-fadeInUp">Contenu</div>
```

#### `.animate-fadeInDown`
Apparition depuis le haut avec fondu
```tsx
<div className="animate-fadeInDown">Contenu</div>
```

#### `.animate-scaleIn`
Zoom progressif
```tsx
<div className="animate-scaleIn">Contenu</div>
```

#### `.animate-slideInLeft`
Glissement depuis la gauche
```tsx
<div className="animate-slideInLeft">Contenu</div>
```

#### `.animate-slideInRight`
Glissement depuis la droite
```tsx
<div className="animate-slideInRight">Contenu</div>
```

### 🌊 Animations Continues

#### `.animate-float`
Flottement doux (6s)
```tsx
<div className="animate-float">Élément flottant</div>
```

#### `.animate-blob`
Mouvement organique (8s)
```tsx
<div className="animate-blob">Forme fluide</div>
```

#### `.animate-pulse-glow`
Pulsation lumineuse rose
```tsx
<button className="animate-pulse-glow">Bouton CTA</button>
```

#### `.animate-gradient-shift`
Dégradé animé (à utiliser avec background-gradient)
```tsx
<div className="bg-gradient-to-r from-rose-400 to-rose-600 animate-gradient-shift">
  Texte
</div>
```

#### `.animate-rotate-slow`
Rotation lente (20s) - parfait pour décoration
```tsx
<div className="animate-rotate-slow">⚙️</div>
```

#### `.animate-heartbeat`
Battement de cœur
```tsx
<span className="animate-heartbeat">❤️</span>
```

#### `.animate-sparkle`
Scintillement
```tsx
<span className="animate-sparkle">✨</span>
```

#### `.animate-shimmer`
Effet brillant qui traverse l'élément
```tsx
<div className="animate-shimmer">Texte brillant</div>
```

---

## ⏱️ Délais d'Animation

Utilisez ces classes pour créer des animations séquentielles :

```tsx
<div className="animate-fadeInUp animation-delay-100">Premier</div>
<div className="animate-fadeInUp animation-delay-200">Deuxième</div>
<div className="animate-fadeInUp animation-delay-300">Troisième</div>
```

Classes disponibles :
- `.animation-delay-100` - 0.1s
- `.animation-delay-200` - 0.2s
- `.animation-delay-300` - 0.3s
- `.animation-delay-500` - 0.5s
- `.animation-delay-1000` - 1s
- `.animation-delay-2000` - 2s
- `.animation-delay-4000` - 4s

---

## 🎭 Effets de Verre (Glass)

### `.glass`
Effet verre classique avec blur
```tsx
<div className="glass rounded-xl p-6">
  Contenu élégant
</div>
```

### `.glass-dark`
Effet verre sombre
```tsx
<div className="glass-dark text-white rounded-xl p-6">
  Overlay sombre
</div>
```

### `.glass-rose`
Effet verre teinté rose - **NOUVEAU** 🌹
```tsx
<div className="glass-rose rounded-xl p-6">
  Contenu rose délicat
</div>
```

---

## 🖱️ Effets de Hover

### `.hover-lift`
Soulèvement élégant avec ombre rose
```tsx
<div className="hover-lift rounded-xl p-6 cursor-pointer">
  Carte interactive
</div>
```

### `.hover-glow`
Halo lumineux rose au survol - **NOUVEAU** ✨
```tsx
<button className="hover-glow px-6 py-3 rounded-full">
  Bouton brillant
</button>
```

### `.hover-shine`
Effet de brillance traversant - **NOUVEAU** 💎
```tsx
<button className="hover-shine bg-gradient-to-r from-rose-500 to-rose-600">
  Effet luxe
</button>
```

---

## 📝 Dégradés de Texte

### `.text-gradient-gold`
Dégradé rose doux
```tsx
<h1 className="text-gradient-gold text-5xl font-serif">
  Titre Élégant
</h1>
```

### `.text-gradient-rose`
Dégradé rose intense
```tsx
<h2 className="text-gradient-rose text-4xl font-serif">
  Titre Romantique
</h2>
```

### `.text-gradient-rose-vibrant`
Dégradé rose animé - **NOUVEAU** 🌟
```tsx
<h1 className="text-gradient-rose-vibrant text-6xl font-serif">
  Titre Spectaculaire
</h1>
```

---

## 🏷️ Badges Luxe

### `.badge-luxe`
Badge premium avec effet hover - **AMÉLIORÉ**
```tsx
<span className="badge-luxe text-rose-700">
  Premium
</span>
```

---

## 🎨 Effet Particules de Fond

### `.particle-bg`
Ajoute des particules animées en arrière-plan - **NOUVEAU**
```tsx
<section className="particle-bg py-24">
  <div className="relative z-10">
    Votre contenu ici
  </div>
</section>
```

---

## 💡 Exemples de Combinaisons

### Carte Premium avec Animation
```tsx
<div className="glass-rose hover-lift animate-fadeInUp rounded-2xl p-8 shadow-xl">
  <span className="badge-luxe text-rose-700 mb-4">Nouveau</span>
  <h3 className="text-gradient-rose text-2xl font-serif mb-2">
    Titre
  </h3>
  <p className="text-gray-600">Description...</p>
</div>
```

### Bouton CTA Spectaculaire
```tsx
<button className="
  bg-gradient-to-r from-rose-500 to-rose-600
  hover-glow hover-shine
  animate-pulse-glow
  text-white font-semibold
  px-8 py-4 rounded-full
  shadow-xl
">
  Réserver Maintenant
</button>
```

### Section Hero avec Animations Séquentielles
```tsx
<section className="particle-bg py-24">
  <div className="max-w-7xl mx-auto px-4">
    <h1 className="
      text-gradient-rose-vibrant
      animate-fadeInDown
      text-6xl font-serif text-center mb-6
    ">
      Ever After Events
    </h1>
    
    <p className="
      animate-fadeInUp animation-delay-200
      text-xl text-gray-600 text-center mb-8
    ">
      Créateurs de moments inoubliables
    </p>
    
    <div className="
      animate-scaleIn animation-delay-500
      flex justify-center
    ">
      <button className="hover-glow hover-shine px-8 py-4 rounded-full">
        Découvrir
      </button>
    </div>
  </div>
</section>
```

---

## 🎯 Tips d'Utilisation

1. **Ne pas surcharger** - Utilisez 1-2 animations max par section
2. **Délais progressifs** - Créez des séquences naturelles avec les delays
3. **Cohérence** - Gardez le même style d'animation par type d'élément
4. **Performance** - Préférez `transform` et `opacity` pour les animations fluides
5. **Accessibilité** - Respectez `prefers-reduced-motion` pour les utilisateurs sensibles

---

## 🌈 Scrollbar Personnalisée

La scrollbar est maintenant **premium** avec :
- Fond dégradé rose pâle
- Curseur dégradé rose intense
- Effet glow au survol
- Bords arrondis

---

Profitez de ces animations pour créer une expérience utilisateur **exceptionnelle** ! 🎉✨

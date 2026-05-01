import React, { useState, useEffect } from 'react';

const QUESTIONS = [
  // Géographie
  {
    category: "Géographie",
    question: "Quel est le plus long fleuve du monde ?",
    options: ["Le Nil", "L'Amazone", "Le Yangtsé", "Le Mississippi"],
    correct: 1,
    fact: "L'Amazone est désormais considérée comme le plus long fleuve (environ 7 062 km), devant le Nil."
  },
  {
    category: "Géographie",
    question: "Quelle est la capitale de l'Australie ?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correct: 2,
    fact: "Canberra a été choisie comme capitale en 1908 pour mettre fin à la rivalité Sydney/Melbourne."
  },
  {
    category: "Géographie",
    question: "Combien de pays composent le continent africain ?",
    options: ["48", "54", "60", "45"],
    correct: 1,
    fact: "L'Afrique compte 54 pays reconnus par l'ONU."
  },
  {
    category: "Géographie",
    question: "Quel détroit sépare l'Europe de l'Afrique ?",
    options: ["Le détroit de Béring", "Le détroit du Bosphore", "Le détroit de Gibraltar", "Le détroit de Magellan"],
    correct: 2,
    fact: "Le détroit de Gibraltar fait seulement 14 km de large à son point le plus étroit."
  },
  {
    category: "Géographie",
    question: "Quel est le plus grand désert du monde ?",
    options: ["Le Sahara", "Le désert de Gobi", "L'Antarctique", "Le désert d'Arabie"],
    correct: 2,
    fact: "L'Antarctique est techniquement le plus grand désert (désert froid) avec 14 millions de km²."
  },
  {
    category: "Géographie",
    question: "Quelle est la capitale de la Mongolie ?",
    options: ["Astana", "Oulan-Bator", "Pékin", "Tachkent"],
    correct: 1,
    fact: "Oulan-Bator signifie 'héros rouge' en mongol."
  },

  // Histoire
  {
    category: "Histoire",
    question: "En quelle année est tombé le mur de Berlin ?",
    options: ["1987", "1989", "1991", "1993"],
    correct: 1,
    fact: "Le 9 novembre 1989, marquant un tournant majeur de la Guerre froide."
  },
  {
    category: "Histoire",
    question: "Qui a peint la Joconde ?",
    options: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Botticelli"],
    correct: 2,
    fact: "Léonard de Vinci a peint la Joconde entre 1503 et 1519. Elle est exposée au Louvre."
  },
  {
    category: "Histoire",
    question: "Quel empereur romain a été assassiné aux ides de mars en 44 av. J.-C. ?",
    options: ["Auguste", "Néron", "Jules César", "Caligula"],
    correct: 2,
    fact: "Jules César fut poignardé au Sénat par un groupe de conspirateurs incluant Brutus."
  },
  {
    category: "Histoire",
    question: "Quelle civilisation a construit Machu Picchu ?",
    options: ["Les Aztèques", "Les Mayas", "Les Incas", "Les Olmèques"],
    correct: 2,
    fact: "Les Incas ont édifié Machu Picchu au XVe siècle, dans les Andes péruviennes."
  },
  {
    category: "Histoire",
    question: "Qui était la première femme à recevoir un prix Nobel ?",
    options: ["Mère Teresa", "Marie Curie", "Rosa Parks", "Simone de Beauvoir"],
    correct: 1,
    fact: "Marie Curie reçoit le Nobel de physique en 1903, puis celui de chimie en 1911."
  },
  {
    category: "Histoire",
    question: "Quel pharaon est célèbre pour son tombeau découvert intact en 1922 ?",
    options: ["Ramsès II", "Toutânkhamon", "Khéops", "Akhenaton"],
    correct: 1,
    fact: "Howard Carter découvrit le tombeau de Toutânkhamon dans la Vallée des Rois."
  },

  // Sciences
  {
    category: "Sciences",
    question: "Quelle est la planète la plus proche du Soleil ?",
    options: ["Vénus", "Mercure", "Mars", "Terre"],
    correct: 1,
    fact: "Mercure orbite à seulement 58 millions de km du Soleil."
  },
  {
    category: "Sciences",
    question: "Quel est le symbole chimique de l'or ?",
    options: ["Or", "Au", "Ag", "Go"],
    correct: 1,
    fact: "Au vient du latin 'aurum'. Ag est l'argent, du latin 'argentum'."
  },
  {
    category: "Sciences",
    question: "Combien d'os possède un être humain adulte ?",
    options: ["186", "206", "256", "306"],
    correct: 1,
    fact: "Un bébé naît avec environ 270 os qui fusionnent pour atteindre 206 à l'âge adulte."
  },
  {
    category: "Sciences",
    question: "Qui a formulé la théorie de la relativité ?",
    options: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Niels Bohr"],
    correct: 1,
    fact: "Einstein publie la relativité restreinte en 1905, puis la générale en 1915."
  },
  {
    category: "Sciences",
    question: "Quel gaz les plantes absorbent-elles pour la photosynthèse ?",
    options: ["L'oxygène", "L'azote", "Le dioxyde de carbone", "L'hydrogène"],
    correct: 2,
    fact: "Les plantes absorbent le CO₂ et rejettent de l'oxygène grâce à la chlorophylle."
  },
  {
    category: "Sciences",
    question: "Quel est l'animal terrestre le plus rapide ?",
    options: ["Le lion", "Le guépard", "L'antilope", "Le cheval"],
    correct: 1,
    fact: "Le guépard peut atteindre 110 km/h sur de courtes distances."
  },

  // Culture / Arts
  {
    category: "Culture",
    question: "Qui a écrit 'Les Misérables' ?",
    options: ["Émile Zola", "Victor Hugo", "Gustave Flaubert", "Honoré de Balzac"],
    correct: 1,
    fact: "Victor Hugo publie ce roman fleuve en 1862, pendant son exil à Guernesey."
  },
  {
    category: "Culture",
    question: "Combien y a-t-il de cordes sur une guitare classique ?",
    options: ["4", "5", "6", "7"],
    correct: 2,
    fact: "Six cordes, accordées traditionnellement en Mi-La-Ré-Sol-Si-Mi."
  },
  {
    category: "Culture",
    question: "Quel film a remporté le premier Oscar du meilleur film en 1929 ?",
    options: ["Les Lumières de la ville", "Les Ailes", "Le Chanteur de jazz", "Metropolis"],
    correct: 1,
    fact: "'Les Ailes' (Wings) est un film muet sur la Première Guerre mondiale."
  },
  {
    category: "Culture",
    question: "De quel pays est originaire le tango ?",
    options: ["Espagne", "Brésil", "Argentine", "Cuba"],
    correct: 2,
    fact: "Le tango est né à Buenos Aires à la fin du XIXe siècle."
  },
  {
    category: "Culture",
    question: "Qui a composé la Neuvième Symphonie ?",
    options: ["Mozart", "Bach", "Beethoven", "Tchaïkovski"],
    correct: 2,
    fact: "Beethoven a composé sa 9e symphonie alors qu'il était devenu sourd."
  },

  // Sport
  {
    category: "Sport",
    question: "Tous les combien d'années ont lieu les Jeux Olympiques d'été ?",
    options: ["2 ans", "3 ans", "4 ans", "5 ans"],
    correct: 2,
    fact: "Les JO d'été ont lieu tous les 4 ans depuis leur rétablissement en 1896."
  },
  {
    category: "Sport",
    question: "Dans quel sport utilise-t-on un 'shuttlecock' (volant) ?",
    options: ["Tennis", "Squash", "Badminton", "Ping-pong"],
    correct: 2,
    fact: "Le volant de badminton peut atteindre plus de 400 km/h en smash."
  },
  {
    category: "Sport",
    question: "Combien de joueurs y a-t-il dans une équipe de football sur le terrain ?",
    options: ["10", "11", "12", "9"],
    correct: 1,
    fact: "11 joueurs dont un gardien de but, depuis la codification du football en 1863."
  },
  {
    category: "Sport",
    question: "Quel pays a gagné la Coupe du Monde de football 2022 ?",
    options: ["France", "Brésil", "Argentine", "Allemagne"],
    correct: 2,
    fact: "L'Argentine de Messi a battu la France aux tirs au but au Qatar."
  },

  // Afrique / Sénégal
  {
    category: "Afrique",
    question: "Quelle est la capitale du Sénégal ?",
    options: ["Thiès", "Saint-Louis", "Dakar", "Touba"],
    correct: 2,
    fact: "Dakar est devenue capitale en 1960, à l'indépendance du Sénégal."
  },
  {
    category: "Afrique",
    question: "Qui fut le premier président du Sénégal ?",
    options: ["Abdou Diouf", "Mamadou Dia", "Léopold Sédar Senghor", "Abdoulaye Wade"],
    correct: 2,
    fact: "Senghor était aussi un grand poète et premier Africain à l'Académie française."
  },
  {
    category: "Afrique",
    question: "Quel est le plus haut sommet d'Afrique ?",
    options: ["Mont Kenya", "Kilimandjaro", "Atlas", "Mont Cameroun"],
    correct: 1,
    fact: "Le Kilimandjaro culmine à 5 895 mètres en Tanzanie."
  },
  {
    category: "Afrique",
    question: "Quelle île au large de Dakar est classée patrimoine mondial UNESCO ?",
    options: ["Île de Ngor", "Île de Gorée", "Île de la Madeleine", "Zanzibar"],
    correct: 1,
    fact: "Gorée fut un haut lieu de la traite négrière du XVe au XIXe siècle."
  },
  {
    category: "Afrique",
    question: "Quel pays africain n'a jamais été colonisé ?",
    options: ["Liberia", "Éthiopie", "Les deux", "Aucun"],
    correct: 2,
    fact: "Le Liberia (fondé par d'anciens esclaves) et l'Éthiopie ont gardé leur indépendance."
  },

  // Divers / Logique
  {
    category: "Divers",
    question: "Quelle est la langue la plus parlée dans le monde (langue maternelle) ?",
    options: ["Anglais", "Espagnol", "Mandarin", "Hindi"],
    correct: 2,
    fact: "Le mandarin compte plus de 900 millions de locuteurs natifs."
  },
  {
    category: "Divers",
    question: "Combien de continents y a-t-il sur Terre ?",
    options: ["5", "6", "7", "Cela dépend"],
    correct: 3,
    fact: "Selon les modèles : 5 (olympique), 6 (français) ou 7 (anglo-saxon). Tous sont valides !"
  },
  {
    category: "Divers",
    question: "Quel est le seul mammifère capable de voler ?",
    options: ["L'écureuil volant", "La chauve-souris", "Le colibri", "Le poisson volant"],
    correct: 1,
    fact: "La chauve-souris est le seul mammifère pratiquant un vol battu véritable."
  },
  {
    category: "Divers",
    question: "Quelle est l'unité monétaire du Japon ?",
    options: ["Le won", "Le yuan", "Le yen", "Le baht"],
    correct: 2,
    fact: "Le yen (¥) est utilisé au Japon depuis 1871."
  },
  {
    category: "Divers",
    question: "Combien de minutes contient une journée ?",
    options: ["1 200", "1 440", "1 660", "1 800"],
    correct: 1,
    fact: "24 heures × 60 minutes = 1 440 minutes par jour."
  }
];

const STORAGE_KEY = 'quiz_culture_generale_top_scores';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [playerName, setPlayerName] = useState('');
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [topScores, setTopScores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadScores();
  }, []);

  const loadScores = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEY, true);
      if (result && result.value) {
        setTopScores(JSON.parse(result.value));
      }
    } catch (err) {
      setTopScores([]);
    }
    setLoading(false);
  };

  const saveScore = async (name, finalScore) => {
    const newEntry = {
      name: name.toUpperCase().slice(0, 12),
      score: finalScore,
      total: shuffledQuestions.length,
      date: new Date().toLocaleDateString('fr-FR')
    };
    const updated = [...topScores, newEntry]
      .sort((a, b) => b.score - a.score || (b.score / b.total) - (a.score / a.total))
      .slice(0, 3);
    
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(updated), true);
      setTopScores(updated);
    } catch (err) {
      console.error('Erreur sauvegarde:', err);
    }
  };

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const startQuiz = () => {
    if (!playerName.trim()) return;
    setShuffledQuestions(shuffle(QUESTIONS).slice(0, 10));
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowFeedback(false);
    setScreen('quiz');
  };

  const handleAnswer = (idx) => {
    if (showFeedback) return;
    setSelected(idx);
    setShowFeedback(true);
    if (idx === shuffledQuestions[currentQ].correct) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQ + 1 < shuffledQuestions.length) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setShowFeedback(false);
    } else {
      const finalScore = score;
      saveScore(playerName, finalScore);
      setScreen('result');
    }
  };

  const resetGame = () => {
    setScreen('home');
    setPlayerName('');
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowFeedback(false);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      width: '100%',
      background: 'radial-gradient(ellipse at top, #1a1f3a 0%, #0d1228 50%, #050810 100%)',
      backgroundAttachment: 'fixed',
      fontFamily: "'Cormorant Garamond', serif",
      color: '#e8e2d0',
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem 1rem',
      boxSizing: 'border-box',
    },
    grain: {
      position: 'absolute',
      inset: 0,
      opacity: 0.06,
      pointerEvents: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    },
    glowDeco: {
      position: 'absolute',
      top: '10%',
      right: '-5%',
      width: '400px',
      height: '400px',
      background: 'radial-gradient(circle, rgba(212,165,116,0.15) 0%, transparent 70%)',
      pointerEvents: 'none',
    },
    glowDeco2: {
      position: 'absolute',
      bottom: '-10%',
      left: '-10%',
      width: '500px',
      height: '500px',
      background: 'radial-gradient(circle, rgba(196,82,82,0.1) 0%, transparent 70%)',
      pointerEvents: 'none',
    },
    wrapper: {
      maxWidth: '720px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 2,
    },
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', paddingTop: '40vh' }}>Chargement...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&display=swap');
        
        * { box-sizing: border-box; }
        body { margin: 0; }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        
        .quiz-fade { animation: fadeUp 0.5s ease-out; }
        
        .quiz-btn {
          background: transparent;
          border: 1px solid #d4a574;
          color: #d4a574;
          padding: 1rem 2.5rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.85rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .quiz-btn:hover {
          background: #d4a574;
          color: #0d1228;
          transform: translate(-2px, -2px);
          box-shadow: 4px 4px 0 #c45252;
        }
        
        .quiz-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        
        .option-btn {
          width: 100%;
          background: rgba(232, 226, 208, 0.03);
          border: 1px solid rgba(232, 226, 208, 0.2);
          color: #e8e2d0;
          padding: 1.25rem 1.5rem;
          margin-bottom: 0.8rem;
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.15rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }
        
        .option-btn:hover:not(:disabled) {
          background: rgba(212, 165, 116, 0.08);
          border-color: #d4a574;
          transform: translateX(8px);
        }
        
        .option-btn:disabled { cursor: default; }
        
        .option-correct {
          background: rgba(106, 153, 78, 0.25) !important;
          border-color: #8fbc6e !important;
          color: #fff !important;
        }
        
        .option-wrong {
          background: rgba(196, 82, 82, 0.25) !important;
          border-color: #c45252 !important;
          animation: shake 0.4s;
        }
        
        .name-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid #d4a574;
          color: #d4a574;
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          letter-spacing: 0.15em;
          padding: 0.5rem 0;
          text-align: center;
          outline: none;
          text-transform: uppercase;
        }
        
        .name-input:focus { border-color: #e8e2d0; color: #e8e2d0; }
        .name-input::placeholder { color: rgba(212, 165, 116, 0.3); letter-spacing: 0.15em; }
        
        .progress-bar {
          height: 1px;
          background: rgba(232, 226, 208, 0.1);
          margin-bottom: 2rem;
          position: relative;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #d4a574, #c45252);
          transition: width 0.5s ease;
        }
        
        .category-tag {
          display: inline-block;
          font-family: 'DM Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          padding: 0.4rem 0.9rem;
          border: 1px solid rgba(212, 165, 116, 0.4);
          color: #d4a574;
          margin-bottom: 1.5rem;
        }
        
        .ornament {
          font-family: 'Playfair Display', serif;
          color: #d4a574;
          font-size: 1.5rem;
          letter-spacing: 0.5em;
          opacity: 0.6;
        }
      `}</style>
      
      <div style={styles.grain}></div>
      <div style={styles.glowDeco}></div>
      <div style={styles.glowDeco2}></div>
      
      <div style={styles.wrapper}>
        {screen === 'home' && <HomeScreen 
          playerName={playerName} 
          setPlayerName={setPlayerName} 
          startQuiz={startQuiz}
          setScreen={setScreen}
          topScores={topScores}
        />}
        {screen === 'quiz' && <QuizScreen 
          question={shuffledQuestions[currentQ]}
          currentQ={currentQ}
          total={shuffledQuestions.length}
          score={score}
          selected={selected}
          showFeedback={showFeedback}
          handleAnswer={handleAnswer}
          nextQuestion={nextQuestion}
        />}
        {screen === 'result' && <ResultScreen 
          score={score}
          total={shuffledQuestions.length}
          playerName={playerName}
          topScores={topScores}
          resetGame={resetGame}
          setScreen={setScreen}
        />}
        {screen === 'scores' && <ScoresScreen 
          topScores={topScores}
          setScreen={setScreen}
        />}
      </div>
    </div>
  );
}

function HomeScreen({ playerName, setPlayerName, startQuiz, setScreen, topScores }) {
  return (
    <div className="quiz-fade" style={{ textAlign: 'center', paddingTop: '3rem' }}>
      <div className="ornament" style={{ marginBottom: '2rem' }}>
        ✦ ✦ ✦
      </div>
      
      <div style={{ 
        fontFamily: "'DM Mono', monospace", 
        fontSize: '0.7rem', 
        letterSpacing: '0.5em',
        color: '#d4a574',
        marginBottom: '1.5rem',
        textTransform: 'uppercase'
      }}>
        Le grand quiz
      </div>
      
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(3.5rem, 11vw, 6.5rem)',
        margin: '0',
        letterSpacing: '-0.02em',
        lineHeight: 0.95,
        fontWeight: 900,
        color: '#e8e2d0',
      }}>
        Culture
      </h1>
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(3.5rem, 11vw, 6.5rem)',
        margin: '0',
        letterSpacing: '-0.02em',
        lineHeight: 0.95,
        fontWeight: 400,
        fontStyle: 'italic',
        color: '#d4a574',
      }}>
        Générale
      </h1>
      
      <div style={{
        width: '40px',
        height: '1px',
        background: '#c45252',
        margin: '2.5rem auto',
      }}></div>
      
      <p style={{ 
        fontSize: '1.15rem', 
        lineHeight: 1.7,
        maxWidth: '480px',
        margin: '0 auto 2rem',
        opacity: 0.85,
        fontStyle: 'italic'
      }}>
        Histoire, géographie, sciences, arts, sport… dix questions tirées au sort parmi cinq continents et mille savoirs. À toi de jouer.
      </p>
      
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: '3rem',
        fontFamily: "'DM Mono', monospace",
        fontSize: '0.65rem',
        letterSpacing: '0.2em',
        color: '#d4a574',
        opacity: 0.7
      }}>
        <span>HISTOIRE</span><span>·</span>
        <span>GÉOGRAPHIE</span><span>·</span>
        <span>SCIENCES</span><span>·</span>
        <span>ARTS</span><span>·</span>
        <span>SPORT</span>
      </div>
      
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.65rem',
          letterSpacing: '0.4em',
          opacity: 0.5,
          marginBottom: '0.8rem',
          textTransform: 'uppercase'
        }}>
          Ton nom
        </div>
        <input 
          className="name-input"
          type="text"
          placeholder="Astou"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          maxLength={12}
          onKeyDown={(e) => e.key === 'Enter' && startQuiz()}
        />
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button 
          className="quiz-btn" 
          onClick={startQuiz}
          disabled={!playerName.trim()}
        >
          Commencer
        </button>
        <button 
          className="quiz-btn" 
          onClick={() => setScreen('scores')}
          style={{ borderColor: '#c45252', color: '#c45252' }}
        >
          ✦ Top 3
        </button>
      </div>
      
      {topScores.length > 0 && (
        <div style={{
          marginTop: '4rem',
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          opacity: 0.4,
          textTransform: 'uppercase'
        }}>
          Record actuel · {topScores[0].name} · {topScores[0].score}/{topScores[0].total}
        </div>
      )}
    </div>
  );
}

function QuizScreen({ question, currentQ, total, score, selected, showFeedback, handleAnswer, nextQuestion }) {
  const progress = ((currentQ + 1) / total) * 100;
  
  return (
    <div className="quiz-fade">
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: "'DM Mono', monospace",
        fontSize: '0.7rem',
        letterSpacing: '0.3em',
        marginBottom: '1rem',
        opacity: 0.6,
        textTransform: 'uppercase'
      }}>
        <span>Question {String(currentQ + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <span style={{ color: '#d4a574' }}>Score · {score}</span>
      </div>
      
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div style={{ marginTop: '2.5rem', marginBottom: '2.5rem' }}>
        <div className="category-tag">
          {question.category}
        </div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.5rem, 4vw, 2.3rem)',
          fontWeight: 400,
          lineHeight: 1.3,
          margin: 0,
          color: '#e8e2d0'
        }}>
          {question.question}
        </h2>
      </div>
      
      <div>
        {question.options.map((opt, idx) => {
          let className = 'option-btn';
          if (showFeedback) {
            if (idx === question.correct) className += ' option-correct';
            else if (idx === selected) className += ' option-wrong';
          }
          return (
            <button
              key={idx}
              className={className}
              onClick={() => handleAnswer(idx)}
              disabled={showFeedback}
            >
              <span style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: '0.8rem',
                color: '#d4a574',
                opacity: 0.7,
                minWidth: '20px'
              }}>
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      
      {showFeedback && (
        <div className="quiz-fade" style={{ marginTop: '2rem' }}>
          <div style={{
            padding: '1.5rem 1.75rem',
            background: 'rgba(232, 226, 208, 0.03)',
            borderLeft: `2px solid ${selected === question.correct ? '#8fbc6e' : '#c45252'}`,
            marginBottom: '1.5rem'
          }}>
            <div style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: '0.65rem',
              letterSpacing: '0.4em',
              color: selected === question.correct ? '#8fbc6e' : '#c45252',
              marginBottom: '0.6rem',
              textTransform: 'uppercase'
            }}>
              {selected === question.correct ? '✓ Bonne réponse' : '✗ Raté'}
            </div>
            <div style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '1.1rem',
              lineHeight: 1.5,
              color: '#e8e2d0'
            }}>
              {question.fact}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <button className="quiz-btn" onClick={nextQuestion}>
              {currentQ + 1 < total ? 'Suivant →' : 'Voir le résultat →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultScreen({ score, total, playerName, topScores, resetGame, setScreen }) {
  const percentage = Math.round((score / total) * 100);
  const isTop3 = topScores.some(s => s.name === playerName.toUpperCase().slice(0, 12) && s.score === score);
  
  let title, subtitle;
  if (percentage >= 90) {
    title = "Érudit";
    subtitle = "Une culture quasi encyclopédique";
  } else if (percentage >= 70) {
    title = "Brillant";
    subtitle = "Tu maîtrises l'essentiel et bien plus";
  } else if (percentage >= 50) {
    title = "Honorable";
    subtitle = "Une base solide à enrichir";
  } else {
    title = "À approfondir";
    subtitle = "Le savoir s'apprivoise, retente ta chance";
  }
  
  return (
    <div className="quiz-fade" style={{ textAlign: 'center', paddingTop: '2rem' }}>
      <div className="ornament" style={{ marginBottom: '1.5rem' }}>✦</div>
      
      <div style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: '0.65rem',
        letterSpacing: '0.5em',
        color: '#d4a574',
        marginBottom: '1rem',
        textTransform: 'uppercase'
      }}>
        Résultat de {playerName.toUpperCase()}
      </div>
      
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(3rem, 9vw, 5.5rem)',
        margin: '0',
        letterSpacing: '-0.02em',
        fontStyle: 'italic',
        fontWeight: 400,
        color: '#e8e2d0',
      }}>
        {title}
      </h1>
      
      <p style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: 'italic',
        fontSize: '1.2rem',
        color: '#d4a574',
        margin: '0.5rem 0 2.5rem',
        opacity: 0.9
      }}>
        {subtitle}
      </p>
      
      <div style={{
        display: 'inline-block',
        border: '1px solid #d4a574',
        padding: '2rem 3.5rem',
        margin: '1rem 0 2rem',
        position: 'relative',
      }}>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.65rem',
          letterSpacing: '0.4em',
          opacity: 0.5,
          marginBottom: '0.6rem',
          textTransform: 'uppercase'
        }}>
          Score final
        </div>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '5rem',
          lineHeight: 1,
          color: '#d4a574',
          fontWeight: 400
        }}>
          {score}<span style={{ fontSize: '2rem', opacity: 0.4 }}>/{total}</span>
        </div>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.85rem',
          marginTop: '0.6rem',
          color: '#c45252',
          letterSpacing: '0.2em'
        }}>
          {percentage}%
        </div>
      </div>
      
      {isTop3 && (
        <div style={{
          margin: '1.5rem auto',
          maxWidth: '400px',
          padding: '1.2rem',
          background: 'rgba(212, 165, 116, 0.1)',
          border: '1px solid #d4a574',
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic',
          fontSize: '1.1rem',
          color: '#d4a574'
        }}>
          ✦ Tu entres dans le Top 3 ✦
        </div>
      )}
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
        <button className="quiz-btn" onClick={resetGame}>
          Rejouer
        </button>
        <button 
          className="quiz-btn" 
          onClick={() => setScreen('scores')}
          style={{ borderColor: '#c45252', color: '#c45252' }}
        >
          ✦ Top 3
        </button>
      </div>
    </div>
  );
}

function ScoresScreen({ topScores, setScreen }) {
  const medals = ['I', 'II', 'III'];
  const medalColors = ['#d4a574', '#a8a496', '#8a6a4a'];
  
  return (
    <div className="quiz-fade" style={{ paddingTop: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="ornament" style={{ marginBottom: '1rem' }}>✦ ✦ ✦</div>
        <div style={{ 
          fontFamily: "'DM Mono', monospace", 
          fontSize: '0.7rem', 
          letterSpacing: '0.5em',
          color: '#d4a574',
          marginBottom: '1rem',
          textTransform: 'uppercase'
        }}>
          Hall of Fame
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.8rem, 8vw, 4.5rem)',
          margin: 0,
          fontStyle: 'italic',
          fontWeight: 400,
          letterSpacing: '-0.02em'
        }}>
          Top Trois
        </h1>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic',
          fontSize: '1.05rem',
          color: '#d4a574',
          opacity: 0.8,
          marginTop: '0.5rem'
        }}>
          les plus brillants
        </div>
      </div>
      
      {topScores.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem 2rem',
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic',
          fontSize: '1.2rem',
          opacity: 0.5
        }}>
          Aucun score enregistré.<br/>Sois le premier à entrer dans la légende.
        </div>
      ) : (
        <div>
          {topScores.map((entry, idx) => (
            <div key={idx} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              padding: '1.75rem',
              marginBottom: '1rem',
              background: idx === 0 ? 'rgba(212, 165, 116, 0.08)' : 'rgba(232, 226, 208, 0.03)',
              borderLeft: `3px solid ${medalColors[idx]}`,
            }}>
              <div style={{ 
                fontFamily: "'Playfair Display', serif",
                fontSize: '2.5rem',
                fontStyle: 'italic',
                color: medalColors[idx],
                minWidth: '50px',
                textAlign: 'center'
              }}>
                {medals[idx]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.6rem',
                  letterSpacing: '0.05em',
                  color: idx === 0 ? '#d4a574' : '#e8e2d0',
                  fontWeight: 400
                }}>
                  {entry.name}
                </div>
                <div style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: '0.65rem',
                  letterSpacing: '0.3em',
                  opacity: 0.4,
                  textTransform: 'uppercase',
                  marginTop: '0.2rem'
                }}>
                  {entry.date}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '2rem',
                  color: idx === 0 ? '#d4a574' : '#e8e2d0',
                  fontWeight: 400
                }}>
                  {entry.score}<span style={{ fontSize: '1rem', opacity: 0.4 }}>/{entry.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <button className="quiz-btn" onClick={() => setScreen('home')}>
          ← Retour
        </button>
      </div>
    </div>
  );
}

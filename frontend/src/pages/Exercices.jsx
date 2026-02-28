import { useState } from "react";
import "../css/Exercices.css";
import Navbar from "../components/Navbar";
export default function Exercices() {
  const [activeCategory, setActiveCategory] = useState("masse");
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [isStarted, setIsStarted] = useState(false);

  const workouts = [
    {
      id: 1,
      category: "masse",
      title: "Masse : Pectoraux & Triceps",
      level: "Intermédiaire",
      duration: "45 min",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
      description: "Développement du volume de la poitrine et des triceps.",
      exercises: [
        {
          name: "Pompes Déclinées (Pieds surélevés)",
          sets: 4,
          reps: "10-12",
          image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&q=80",
        },
        {
          name: "Dips Buste Penché",
          sets: 4,
          reps: "8-12",
          image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&q=80",
        },
        {
          name: "Pompes Diamant",
          sets: 4,
          reps: "10-15",
          image: "https://images.unsplash.com/photo-1603287681836-b174ce5074c2?w=600&q=80",
        },
        {
          name: "Pompes Larges",
          sets: 3,
          reps: "Max",
          image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
        }
      ],
    },
    {
      id: 2,
      category: "endurance",
      title: "Endurance : Circuit Complet",
      level: "Débutant",
      duration: "30 min",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
      description: "Amélioration du cardio et de la résistance globale.",
      exercises: [
        {
          name: "Jumping Jacks",
          sets: 4,
          reps: "45 sec",
          image: "data:image/jpeg;base64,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",
        },
        {
          name: "Burpees",
          sets: 4,
          reps: "15",
          image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=600&q=80",
        },
        {
          name: "Montées de Genoux",
          sets: 4,
          reps: "45 sec",
          image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80",
        },
        {
          name: "Mountain Climbers",
          sets: 4,
          reps: "30",
          image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&q=80",
        }
      ],
    },
    {
      id: 3,
      category: "force",
      title: "Force : Haut du Corps",
      level: "Avancé",
      duration: "50 min",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80",
      description: "Développement de la force pure du dos et des épaules.",
      exercises: [
        {
          name: "Tractions Pronation (Lestées si possible)",
          sets: 5,
          reps: "5-8",
          image: "https://louismove.com/wp-content/uploads/2022/12/17631101-Shoulder-Grip-Pull-up_Back_medium.png.webp",
        },
        {
          name: "Pompes Poirier (Pike Push-ups)",
          sets: 5,
          reps: "6-10",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS69JgefmOG3XrqasNCq0V1-D5uTBtIZBti_Q&s",
        },
        {
          name: "Tractions Supination (Chin-ups)",
          sets: 4,
          reps: "6-8",
          image: "data:image/jpeg;base64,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",
        },
        {
          name: "Dips (Lestés si possible)",
          sets: 4,
          reps: "6-10",
          image: "https://images.unsplash.com/photo-1530822847156-5df684ec5ee1?w=600&q=80",
        }
      ],
    },
    {
      id: 4,
      category: "skills",
      title: "Skills : Gainage Extrême",
      level: "Avancé",
      duration: "40 min",
      image: "https://images.unsplash.com/photo-1599058945522-28d584b6f4ff?w=800&q=80",
      description: "Travail du tronc pour débloquer les figures statiques.",
      exercises: [
        {
          name: "Front Lever Tuck",
          sets: 5,
          reps: "10-15 sec",
          image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80",
        },
        {
          name: "L-Sit au sol ou sur barres",
          sets: 4,
          reps: "15-20 sec",
          image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
        },
        {
          name: "Dragon Flags",
          sets: 4,
          reps: "5-8",
          image: "https://www.callisthenies.fr/wp-content/uploads/2025/04/Dragon-flag-execution.gif",
        },
        {
          name: "Hollow Body Hold",
          sets: 4,
          reps: "45 sec",
          image: "https://images.unsplash.com/photo-1517964603305-11c0f6f66012?w=600&q=80",
        }
      ],
    },
  ];

  const categories = [...new Set(workouts.map((w) => w.category))];
  const filteredWorkouts = workouts.filter((w) => w.category === activeCategory);

  if (selectedWorkout && isStarted) {
    return (
      <div className="workout-mode">
        <button
          className="back-btn"
          onClick={() => {
            setIsStarted(false);
            setSelectedWorkout(null);
          }}
        >
          ❌ Quitter la séance
        </button>

        <h2 className="workout-title">{selectedWorkout.title}</h2>

        <div className="workout-exercises">
          {selectedWorkout.exercises.map((exo, index) => (
            <div key={index} className="workout-exo-card">
              <img
                src={exo.image}
                alt={exo.name}
                className="workout-exo-img"
              />

              <div className="workout-exo-content">
                <h3>
                  Exercice {index + 1} : {exo.name}
                </h3>

                <div className="workout-stats">
                  <span>🔵 {exo.sets} séries</span>
                  <span>⚡ {exo.reps} répétitions ou durée</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (selectedWorkout && !isStarted) {
    return (
      <div className="session-view">
        <button className="back-btn" onClick={() => setSelectedWorkout(null)}>
          ← Retour
        </button>

        <div className="session-banner">
          <img
            src={selectedWorkout.image}
            alt={selectedWorkout.title}
            className="session-banner-img"
          />
          <div className="session-overlay">
            <h2>{selectedWorkout.title}</h2>
            <p>{selectedWorkout.description}</p>
            <div className="session-meta">
              <span>⏱ {selectedWorkout.duration}</span>
              <span> 🎯 {selectedWorkout.level}</span>
            </div>
          </div>
        </div>

        <button
          className="start-workout-btn"
          onClick={() => setIsStarted(true)}
        >
          🚀 Commencer l'entraînement
        </button>
      </div>
    );
  }

  return (
    <div className="exercices-wrapper">
      <header>
        <h1>Zone d'Entraînement</h1>
        <p>Choisis ton objectif</p>
      </header>

      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? "active-tab" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat === "masse" && "💪 Masse"}
            {cat === "endurance" && "🏃 Endurance"}
            {cat === "force" && "🔥 Force"}
            {cat === "skills" && "⚡ Skills"}
          </button>
        ))}
      </div>

      <div className="workout-grid">
        {filteredWorkouts.map((workout) => (
          <div
            key={workout.id}
            className="workout-card"
            onClick={() => setSelectedWorkout(workout)}
          >
            <img
              src={workout.image}
              alt={workout.title}
              className="card-img"
            />
            <h3>{workout.title}</h3>
            <p>{workout.description}</p>
            <span>⏱ {workout.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
import { Link } from "react-router-dom";
import '../css/Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <span className="hero-badge">Street Workout</span>

        <h1 className="hero-title">
          Forge ton<br />
          <span className="hero-title-outline">Corps.</span>{' '}
          <span className="hero-title-accent">Dépasse</span><br />
          tes limites.
        </h1>

        <p className="hero-sub">
          Entraîne-toi partout, sans salle, sans excuses.<br />
          Programmes, matériel et suivi pour athlètes urbains.
        </p>

        <div className="hero-actions">
          <Link to="/exercices" className="hero-cta">Commencer l'entraînement</Link>
          <Link to="/blog" className="hero-ghost">Découvrir le blog →</Link>
        </div>

        <div className="hero-stats">
          
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-number">15k</span>
            <span className="hero-stat-label">Athlètes</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-number">100%</span>
            <span className="hero-stat-label">Gratuit</span>
          </div>
        </div>
      </section>

      <section className="features">
        <p className="section-eyebrow">Ce qu'on t'offre</p>
        <h2 className="section-title">Tout ce dont tu as besoin</h2>

        <div className="features-grid">
          <div className="feature-card feature-card--highlight">
            <span className="feature-icon">🔥</span>
            <h3 className="feature-title">Programmes d'entraînement</h3>
            <p className="feature-desc">
              Des routines Street Workout structurées pour débutants et confirmés.
              Progressif, intense, efficace.
            </p>
            <Link to="/exercices" className="feature-link">Explorer →</Link>
          </div>

          <div className="feature-card">
            <span className="feature-icon">📚</span>
            <h3 className="feature-title">Blog & Tutoriels</h3>
            <p className="feature-desc">
              Apprends à maîtriser le Muscle-Up, gère ta nutrition et découvre nos astuces.
            </p>
            <Link to="/blog" className="feature-link">Découvrir →</Link>
          </div>

          <div className="feature-card">
            <span className="feature-icon">🏆</span>
            <h3 className="feature-title">Objectifs & Suivi</h3>
            <p className="feature-desc">
              Fixe tes objectifs, mesure ta progression et reste motivé.
            </p>
            <Link to="/profil" className="feature-link">Mon espace →</Link>
          </div>
        </div>
      </section>

      <section className="shop-banner">
        <div className="shop-banner-inner">
          <div className="shop-banner-content">
            <p className="section-eyebrow">Le Blog</p>
            <h2 className="shop-banner-title">Passe au niveau supérieur</h2>
            <p className="shop-banner-sub">
              Découvre nos derniers articles pour débloquer les figures emblématiques.
            </p>
            <Link to="/blog" className="shop-cta">Lire les articles</Link>
          </div>
          <div className="shop-banner-deco">
            <div className="deco-ring deco-ring--1" />
            <div className="deco-ring deco-ring--2" />
            <span className="deco-emoji">📖</span>
          </div>
        </div>
      </section>
    </div>
  );
}
import '../css/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">

        <div className="footer-brand">
          <span className="footer-logo">Workout<span>App</span></span>
          <p className="footer-tagline">
            Entraîne-toi partout,<br />sans salle, sans excuses.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Navigation</h4>
            <a href="/">Accueil</a>
            <a href="/exercices">Exercices</a>
            <a href="/shop">Boutique</a>
          </div>
          <div className="footer-col">
            <h4>Compte</h4>
            <a href="/login">Connexion</a>
            <a href="/register">Inscription</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:contact@workoutapp.fr">contact@workoutapp.fr</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} WorkoutApp — Tous droits réservés</span>
        <div className="footer-bottom-links">
          <a href="#">Mentions légales</a>
          <a href="#">Confidentialité</a>
        </div>
      </div>
    </footer>
  );
}
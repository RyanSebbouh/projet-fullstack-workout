import { Link, useNavigate } from 'react-router-dom';
import '../css/Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  
  // Je vérifie si un token est présent dans le stockage du navigateur
  const isAuthenticated = !!localStorage.getItem("token");

  // Je crée la fonction pour se déconnecter proprement
  const handleLogout = () => {
    // Je vide le token de la mémoire
    localStorage.removeItem("token");
    // Je renvoie vers la page de connexion
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">Workout App</Link>
      </div>
      
      <ul className="navbar-links">
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/blog">Blog</Link></li>
        <li><Link to="/exercices">Exercices</Link></li>
        
        {/* J'affiche les boutons dynamiquement selon l'état de connexion */}
        {isAuthenticated ? (
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Déconnexion
            </button>
          </li>
        ) : (
          <>
            <li><Link to="/login" className="login-link">Connexion</Link></li>
            <li><Link to="/register" className="register-btn">S'inscrire</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}
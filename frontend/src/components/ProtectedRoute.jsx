import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const token = localStorage.getItem("token");

  // je refuse l'accès et je renvoie au login si la personne n'est pas connectée
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // je vérifie si la page demande des droits d'administrateur
  if (requireAdmin) {
    try {
      // je décode la partie payload du token JWT pour lire les rôles
      const payload = JSON.parse(atob(token.split('.')[1]));
      
      if (!payload.roles || !payload.roles.includes('ROLE_ADMIN')) {
        // je redirige vers l'accueil si ce n'est qu'un utilisateur normal
        return <Navigate to="/" replace />;
      }
    } catch (error) {
      return <Navigate to="/login" replace />;
    }
  }

  // j'autorise l'affichage de la page si tous les contrôles sont bons
  return children;
}
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="app-navbar">
      <Link className="app-brand" to="/">Online Quiz</Link>
      <Link className="navbar-home-link" to="/">Home</Link>
    </nav>
  );
}
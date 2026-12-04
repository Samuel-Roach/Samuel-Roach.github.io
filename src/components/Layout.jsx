import { NavLink, Outlet } from 'react-router-dom';
import ThemeToggle from '../theme/ThemeToggle';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/career', label: 'Career' },
  { to: '/projects', label: 'Projects' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  return (
    <div className="wrap">
      <nav className="site-nav">
        <NavLink to="/" className="mark">
          SAMUEL ROACH
        </NavLink>
        <ul>
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
      <Outlet />
      <footer className="site-footer">© {new Date().getFullYear()} Samuel Roach</footer>
    </div>
  );
}

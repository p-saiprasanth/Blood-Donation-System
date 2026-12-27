import { NavLink } from 'react-router-dom';

export function Navbar() {
  return <header className="nav"><div className="shell nav-inner">
    <span className="brand">Community Blood Donation</span>
    <span className="pill">LOCAL DEMO</span>
    <nav aria-label="Main navigation">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/register">Register</NavLink>
      <NavLink to="/request-blood">Simulate Request</NavLink>
      <NavLink to="/donors">Demo Donors</NavLink>
    </nav>
  </div></header>;
}

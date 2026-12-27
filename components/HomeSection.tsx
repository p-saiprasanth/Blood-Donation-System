import { Link } from 'react-router-dom';

export function HomeSection() {
  return <section className="hero">
    <p className="eyebrow">An educational prototype</p>
    <h1>Practice a donation coordination workflow</h1>
    <p>Register synthetic donor records, browse the fictional directory and simulate a request with exact blood group and city labels.</p>
    <p className="notice">This is not a real emergency medical service. It does not assess safety, compatibility or donor eligibility, and never contacts anyone. For real emergencies, contact local emergency services or a healthcare provider.</p>
    <div className="actions"><Link className="button" to="/register">Register demo donor</Link><Link className="button secondary" to="/donors">View demo directory</Link></div>
  </section>;
}

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { api } from './api';
import { BLOOD_GROUPS } from './constants';

export default function EmergencyRequestForm() {
  const [bloodGroup,setBloodGroup] = useState('');
  const [city,setCity] = useState('');
  const [hospital,setHospital] = useState('');
  const [cities,setCities] = useState<string[]>([]);
  const [hospitals,setHospitals] = useState<string[]>([]);
  const [busy,setBusy] = useState(false);
  const [status,setStatus] = useState('');
  const pending = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    api.options(controller.signal).then(data => { setCities(data.cities); setHospitals(data.hospitals); })
      .catch(error => { if (!controller.signal.aborted) setStatus(error.message); });
    return () => { controller.abort(); pending.current?.abort(); };
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setStatus('');
    const controller = new AbortController();
    pending.current = controller;
    try {
      const result = await api.simulateRequest({ bloodGroup,city,hospital },controller.signal);
      setStatus(result.message);
      setBloodGroup(''); setCity(''); setHospital('');
    } catch (error) {
      setStatus(controller.signal.aborted ? 'Simulation cancelled.' : error instanceof Error ? error.message : 'Simulation failed.');
    } finally { setBusy(false); pending.current = null; }
  }
  return <section className="card"><h1>Simulate a request</h1>
    <p className="notice">This exercise compares exact labels on fictional records. It does not establish medical compatibility, availability or donor eligibility. No alerts or messages are sent.</p>
    <form onSubmit={submit}>
      <label>Blood group label<select required value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}><option value="">Choose...</option>{BLOOD_GROUPS.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Fictional city<select required value={city} onChange={e => setCity(e.target.value)}><option value="">Choose...</option>{cities.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Fictional hospital<select required value={hospital} onChange={e => setHospital(e.target.value)}><option value="">Choose...</option>{hospitals.map(value => <option key={value}>{value}</option>)}</select></label>
      <button type="submit" disabled={busy || !cities.length}>{busy ? 'Simulating...' : 'Run request simulation'}</button>
    </form><p role="status" aria-live="polite">{status}</p>
  </section>;
}

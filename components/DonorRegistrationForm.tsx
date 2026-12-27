import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../api';
import { ToastType } from '../types';
import { BLOOD_GROUPS } from '../constants';
type Props = { showToast: (message: string, type: ToastType) => void };

export function DonorRegistrationForm({ showToast }: Props) {
  const [bloodGroup,setBloodGroup] = useState('');
  const [city,setCity] = useState('');
  const [cities,setCities] = useState<string[]>([]);
  const [busy,setBusy] = useState(false);
  const [status,setStatus] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    api.options(controller.signal).then(data => setCities(data.cities))
      .catch(error => { if (!controller.signal.aborted) setStatus(error.message); });
    return () => controller.abort();
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus('');
    try {
      const { donor } = await api.register({ bloodGroup,city });
      const message = donor.fullName + ' registered (fictional record only).';
      setStatus(message);
      showToast(message,ToastType.Success);
      setBloodGroup(''); setCity('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Registration failed.';
      setStatus(message); showToast(message,ToastType.Error);
    } finally { setBusy(false); }
  }
  return <section className="card"><h1>Register fictional donor</h1>
    <p>Use the listed fictional locations only. The system generates a display name; no contact details are collected.</p>
    <form onSubmit={submit}>
      <label>Blood group label<select required value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}><option value="">Choose...</option>{BLOOD_GROUPS.map(group => <option key={group}>{group}</option>)}</select></label>
      <label>Fictional city<select required value={city} onChange={e => setCity(e.target.value)}><option value="">Choose...</option>{cities.map(value => <option key={value}>{value}</option>)}</select></label>
      <button disabled={busy || cities.length === 0} type="submit">{busy ? 'Adding...' : 'Add demo donor'}</button>
    </form><p role="status" aria-live="polite">{status}</p>
  </section>;
}

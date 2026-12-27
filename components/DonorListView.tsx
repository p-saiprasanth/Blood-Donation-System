import { useEffect, useState } from 'react';
import { api } from '../api';
import type { Donor } from '../types';

export function DonorListView() {
  const [donors,setDonors] = useState<Donor[]>([]);
  const [status,setStatus] = useState('Loading fictional records...');
  useEffect(() => {
    const controller = new AbortController();
    api.donors(controller.signal).then(data => {
      setDonors(data.donors); setStatus(data.donors.length + ' fictional records');
    }).catch(error => { if (!controller.signal.aborted) setStatus(error.message); });
    return () => controller.abort();
  }, []);
  return <section className="card"><h1>Fictional donor directory</h1>
    <p role="status">{status}</p><div className="table-scroll"><table>
      <thead><tr><th>Record</th><th>Sample name</th><th>Blood group label</th><th>City</th></tr></thead>
      <tbody>{donors.map(d => <tr key={d.id}><td>{d.id}</td><td>{d.fullName}</td><td>{d.bloodGroup}</td><td>{d.city}</td></tr>)}</tbody>
    </table></div><p>Not an availability list. Records are synthetic and reset on server restart.</p></section>;
}

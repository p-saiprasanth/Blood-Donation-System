/* Local educational simulation. No contact data, real donor decisions or messaging. */
import { createServer } from 'node:http';

export const BLOOD_GROUPS = Object.freeze(['A+','A-','B+','B-','AB+','AB-','O+','O-']);
export const CITIES = Object.freeze(['Demo City North','Demo City South']);
export const HOSPITALS = Object.freeze(['Demo Hospital One','Demo Hospital Two']);
const initialDonors = [
  { id: 'D001', fullName: 'Sample Donor 1', bloodGroup: 'A+', city: CITIES[0] },
  { id: 'D002', fullName: 'Sample Donor 2', bloodGroup: 'O+', city: CITIES[0] },
  { id: 'D003', fullName: 'Sample Donor 3', bloodGroup: 'B+', city: CITIES[1] },
  { id: 'D004', fullName: 'Sample Donor 4', bloodGroup: 'A+', city: CITIES[1] },
];
class InputError extends Error {
  constructor(message, status = 400) { super(message); this.status = status; }
}
function checkChoice(value, choices, field) {
  if (!choices.includes(value)) throw new InputError('Choose a listed ' + field + '.');
  return value;
}
function onlyFields(data, names) {
  if (!data || typeof data !== 'object' || Array.isArray(data) ||
      JSON.stringify(Object.keys(data).sort()) !== JSON.stringify([...names].sort())) {
    throw new InputError('Use only the listed demo fields; do not submit personal data.');
  }
}
export function createDemoModel() {
  const donors = initialDonors.map(d => ({ ...d }));
  let nextId = donors.length + 1;
  let requests = 0;
  return {
    list() { return donors.map(d => ({ ...d })); },
    register(data) {
      onlyFields(data, ['bloodGroup','city']);
      const bloodGroup = checkChoice(data.bloodGroup, BLOOD_GROUPS, 'blood group');
      const city = checkChoice(data.city, CITIES, 'city');
      if (donors.length >= 100) throw new InputError('Demo donor limit reached. Restart the server.', 409);
      const donor = { id: 'D' + String(nextId).padStart(3,'0'),
        fullName: 'Sample Donor ' + nextId++, bloodGroup, city };
      donors.push(donor);
      return { ...donor };
    },
    request(data) {
      onlyFields(data, ['bloodGroup','city','hospital']);
      const bloodGroup = checkChoice(data.bloodGroup, BLOOD_GROUPS, 'blood group');
      const city = checkChoice(data.city, CITIES, 'city');
      const hospital = checkChoice(data.hospital, HOSPITALS, 'hospital');
      // Simplified exact-label exercise only. This does not assess compatibility, eligibility or availability.
      const matches = donors.filter(d => d.bloodGroup === bloodGroup && d.city === city);
      return { id: 'R' + String(++requests).padStart(3,'0'), hospital,
        matchCount: matches.length, mode: 'simulation', notified: 0,
        message: matches.length
          ? 'Found ' + matches.length + (matches.length === 1 ? ' fictional record' : ' fictional records') + ' with the exact selected labels. No one was contacted.'
          : 'No fictional records match these exact labels. No one was contacted.' };
    }
  };
}
async function readJson(req) {
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) {
    throw new InputError('Expected application/json.', 415);
  }
  let size = 0; const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 4096) throw new InputError('Payload too large.', 413);
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new InputError('Invalid JSON.'); }
}
function json(res, status, body) {
  res.writeHead(status, { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff' });
  res.end(JSON.stringify(body));
}
export function createDemoServer({ model = createDemoModel(), assets = {} } = {}) {
  return createServer(async (req,res) => {
    try {
      const path = new URL(req.url, 'http://localhost').pathname;
      if (req.method === 'GET' && Object.hasOwn(assets,path)) {
        const asset = assets[path];
        res.writeHead(200, { 'Content-Type':asset.type, 'Cache-Control':'no-store',
          'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'no-referrer',
          'Content-Security-Policy':"default-src 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" });
        return res.end(asset.body);
      }
      if (req.method === 'GET' && path === '/api/health') return json(res, 200, { status:'ok', mode:'simulation' });
      if (req.method === 'GET' && path === '/api/options') return json(res, 200, { bloodGroups:BLOOD_GROUPS, cities:CITIES, hospitals:HOSPITALS });
      if (req.method === 'GET' && path === '/api/donors') return json(res, 200, { donors:model.list() });
      if (req.method === 'POST' && path === '/api/donors') return json(res, 201, { donor:model.register(await readJson(req)) });
      if (req.method === 'POST' && path === '/api/requests') return json(res, 200, model.request(await readJson(req)));
      return json(res, 404, { message:'Route not found.' });
    } catch (err) {
      if (err instanceof InputError) return json(res, err.status, { message:err.message });
      return json(res, 500, { message:'Unexpected demo server error.' });
    }
  });
}

const $ = id => document.getElementById(id);
async function api(path, data) {
  const response = await fetch(path, data === undefined ? undefined : {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
  });
  const content = await response.json();
  if (!response.ok) throw new Error(content.message || 'The local demo server returned an error.');
  return content;
}
function options(select, items) {
  select.replaceChildren(new Option('Choose...', ''));
  for (const item of items) select.append(new Option(item,item));
}
async function refresh() {
  try {
    const { donors } = await api('/api/donors');
    const elements = donors.map(d => {
      const row = document.createElement('tr');
      for (const value of [d.id,d.fullName,d.bloodGroup,d.city]) {
        const cell = document.createElement('td'); cell.textContent = value; row.append(cell);
      }
      return row;
    });
    $('donors').replaceChildren(...elements);
    $('directory-status').textContent = donors.length + ' fictional records';
  } catch (error) { $('directory-status').textContent = error.message; }
}
function bind(formId, handler) {
  const form = $(formId), status = $(formId+'-status'), button = form.querySelector('button');
  form.addEventListener('submit', async event => {
    event.preventDefault(); button.disabled = true; status.textContent = 'Working...';
    try {
      const data = Object.fromEntries(new FormData(form));
      status.textContent = await handler(data);
      form.reset();
    } catch (error) { status.textContent = error.message; }
    finally { button.disabled = false; }
  });
}
try {
  const catalogue = await api('/api/options');
  for (const id of ['register','request']) {
    const form = $(id);
    options(form.elements.bloodGroup,catalogue.bloodGroups);
    options(form.elements.city,catalogue.cities);
  }
  options($('request').elements.hospital,catalogue.hospitals);
  bind('register',async data => {
    const { donor } = await api('/api/donors',data); await refresh();
    return donor.fullName + ' was created (fictional only).';
  });
  bind('request',async data => (await api('/api/requests',data)).message);
  await refresh();
} catch (error) {
  $('directory-status').textContent = 'Could not load local options: ' + error.message;
  for (const button of document.querySelectorAll('button')) button.disabled = true;
}

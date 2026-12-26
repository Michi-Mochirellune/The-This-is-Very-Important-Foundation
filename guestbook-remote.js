(() => {
  const API_URL = 'https://guestbookeov.haruhimichika.workers.dev';
  const ul = document.getElementById('gbEntries');
  const form = document.getElementById('guestbookForm');
  const nameIn = document.getElementById('gbName');
  const msgIn = document.getElementById('gbMessage');
  const clr = document.getElementById('gbClearBtn');
  if (!ul || !form || !msgIn) return;
  if (clr) clr.style.display = 'none';

  const render = (list) => {
    ul.innerHTML = '';
    if (!Array.isArray(list) || !list.length) {
      ul.innerHTML = '<li class="empty-note">Записей пока нет.</li>';
      return;
    }
    for (let i = list.length - 1; i >= 0; i--) {
      const item = list[i];
      const li = document.createElement('li');
      li.className = 'gb-entry';
      const meta = document.createElement('div');
      meta.className = 'gb-entry-meta';
      const strong = document.createElement('strong');
      strong.textContent = item.name || 'Аноним';
      meta.appendChild(strong);
      if (item.date) meta.appendChild(document.createTextNode(' — ' + item.date));
      const p = document.createElement('p');
      p.className = 'gb-entry-text';
      p.textContent = item.message || '';
      li.append(meta, p);
      ul.append(li);
    }
  };

  fetch(API_URL).then((r) => r.json()).then(render).catch(() => {});

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    const message = msgIn.value.trim();
    if (!message) return;
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const now = new Date();
    const date = now.toLocaleDateString() + ' ' + now.toLocaleTimeString().slice(0, 5);
    try {
      const r = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: (nameIn && nameIn.value.trim()) || '', message, date }),
      });
      if (r.ok) {
        msgIn.value = '';
        render(await r.json());
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  }, true);
})();

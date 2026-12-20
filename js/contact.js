/* MAD VISUALS — enquiry form (GitHub Pages has no server, so this composes an email) */
(() => {
  const MV = window.MV;
  const form = document.getElementById('enquiry');
  if (!MV || !form) return;
  const select = form.elements.service;
  const status = document.getElementById('form-status');

  MV.services.forEach(s => select.add(new Option(s.name, s.name)));
  select.add(new Option('Something else', 'Something else'));

  const wanted = new URLSearchParams(location.search).get('service');
  const match = MV.services.find(s => s.id === wanted);
  if (match) select.value = match.name;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const f = form.elements;
    const lines = [
      `Name: ${f.name.value.trim()}`,
      `Email: ${f.email.value.trim()}`,
      `Project type: ${f.service.value}`,
      f.where.value.trim() ? `Location / date: ${f.where.value.trim()}` : '',
      '', f.message.value.trim()
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '');
    const subject = `Project enquiry — ${f.service.value} (${f.name.value.trim()})`;
    const href = `mailto:${MV.site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    status.innerHTML = `Opening your email app… If nothing opens, <a href="${href}">click here</a> or write to <a href="mailto:${MV.site.email}">${MV.site.email}</a>.`;
    window.location.href = href;
  });
})();

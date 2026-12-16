// Keep existing simulator links (including embedded views) and mobile startup intact.
{
 const params = new URLSearchParams(location.search);
 const direct = ['layout','debug','workspace','room','view','year','device','project','rack'].some(key => params.has(key));
 const mobile = matchMedia('(pointer:coarse)').matches || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
 const root = document.documentElement;
 if (mobile || direct || params.get('simulator') === '1') {
  if (!mobile && !params.has('workspace')) root.dataset.station = 'enabled';
  if (!mobile && !direct) root.dataset.startAt = 'station';
  const src = document.currentScript.dataset.src;
  document.addEventListener('DOMContentLoaded', () => {
   const entry = document.createElement('script');
   entry.type = 'module';
   entry.src = src;
   document.body.append(entry);
  });
 } else {
  root.classList.add('workspace-home');
  document.title = 'เลือกพื้นที่ทำงาน · Ultimate Topology Studio';
  document.addEventListener('DOMContentLoaded', () => {
   document.body.prepend(document.getElementById('homeTemplate').content);
   const home = document.getElementById('workspaceHome');
   const guide = home.querySelector('dialog');
   home.querySelector('button').onclick = () => guide.showModal();
   const choices = home.querySelectorAll('nav a');
   document.addEventListener('keydown', event => {
    if (guide.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (/^[1-4]$/.test(event.key)) choices[Number(event.key) - 1].click();
   });
  });
 }
}

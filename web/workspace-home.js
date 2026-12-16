// Only explicit simulator links (including embedded views) skip the workspace chooser.
{
 const params = new URLSearchParams(location.search);
 const direct = ['layout','debug','workspace','room','view','year','device','project','rack'].some(key => params.has(key));
 const mobile = matchMedia('(pointer:coarse)').matches || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
 const root = document.documentElement;
 if (direct || params.get('simulator') === '1') {
  if (!direct && params.get('tour') === 'dwdm') root.dataset.tour = 'dwdm';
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
   if (mobile) {
    choices[3].querySelector('strong + span').textContent = 'สำรวจตู้ R20 · DWDM ในศูนย์ข้อมูล';
    choices[3].querySelector('b').textContent = 'ดูตู้ DWDM';
    home.querySelector('.home-hint').textContent = 'เปิดบนคอมพิวเตอร์เพื่อขึ้นรถไฟจากสถานีหมอชิต';
    guide.querySelector('[data-ride-guide]').textContent = 'บนมือถือ เมนูนี้จะพาไปหน้าตู้ R20 · DWDM โดยตรง หากต้องการขึ้นรถไฟและเดินกลับชานชาลา ให้เปิดเว็บบนคอมพิวเตอร์';
    guide.querySelector('[data-return-guide]').hidden = true;
   }
   document.addEventListener('keydown', event => {
    if (guide.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (/^[1-4]$/.test(event.key)) choices[Number(event.key) - 1].click();
   });
  });
 }
}

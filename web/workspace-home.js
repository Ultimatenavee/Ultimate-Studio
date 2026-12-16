// Only explicit simulator links (including embedded views) skip the workspace chooser.
{
 const params = new URLSearchParams(location.search);
 const direct = ['layout','debug','workspace','room','view','year','device','project','rack'].some(key => params.has(key));
 const mobile = matchMedia('(pointer:coarse)').matches || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
 const root = document.documentElement;
 if (direct || params.get('simulator') === '1') {
  if (!direct && params.get('tour') === 'dwdm') root.dataset.tour = 'dwdm';
  if (!params.has('workspace')) root.dataset.station = 'enabled';
  if (!direct) root.dataset.startAt = 'station';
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
    home.querySelector('.home-hint').textContent = 'แตะเมนูเพื่อเริ่มใช้งาน';
    guide.querySelector('[data-ride-guide]').textContent = 'แตะฉากเพื่อเริ่ม ใช้จอยซ้ายเดิน ลากนิ้วบนฉากเพื่อมองรอบตัว รอประตูรถไฟเปิดแล้วดันจอยไปทางซ้ายเพื่อขึ้นรถไฟไปยังตู้ R20 · DWDM ถ้าเครื่องเปิด WebGPU ไม่ได้ ให้แตะ “ไปศูนย์ข้อมูลทันที”';
    guide.querySelector('[data-return-guide]').textContent = 'ขากลับ แตะ “ประตูไปหมอชิต” แล้วดันจอยขึ้นเพื่อเดินผ่านประตูกลับชานชาลา ';
   }
   document.addEventListener('keydown', event => {
    if (guide.open || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (/^[1-4]$/.test(event.key)) choices[Number(event.key) - 1].click();
   });
  });
 }
}

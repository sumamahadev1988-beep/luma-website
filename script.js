// Edit your contact details here. Leave social links empty until you have them.
const CONFIG = { email: 'hello@example.com', instagram: '', youtube: '' };

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
document.documentElement.classList.add('js');

$$('[data-email]').forEach(a => { a.textContent = CONFIG.email; a.href = `mailto:${CONFIG.email}`; });
if (CONFIG.email !== 'hello@example.com') $('#contact small')?.remove();
$$('[data-social]').forEach(el => {
  const key = el.dataset.social;
  if (!CONFIG[key]) return;
  const a = Object.assign(document.createElement('a'), { href: CONFIG[key], target: '_blank', rel: 'noopener', textContent: key[0].toUpperCase() + key.slice(1) });
  el.replaceWith(a);
});

const menu = $('.menu'), nav = $('#nav');
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = (e) => { if (e.target.closest('a')) setMenu(false); };

$$('[data-service]').forEach(a => a.onclick = () => { $('[name=service]').value = a.dataset.service; });

const dialog = $('#preview'), video = dialog.querySelector('video');
$$('.tile').forEach(t => t.onclick = () => {
  dialog.querySelector('h3').textContent = t.dataset.title;
  dialog.querySelector('p').textContent = t.dataset.info;
  video.hidden = !t.dataset.video;
  if (t.dataset.video) video.src = t.dataset.video; else video.removeAttribute('src');
  dialog.showModal();
});
dialog.onclose = () => video.pause();

$('#enquiry').onsubmit = (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`${d.get('service')} enquiry from ${d.get('name')}`);
  location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${encodeURIComponent(d.get('message'))}`;
  $('#status').textContent = `Opening your email app. If nothing opens, write to ${CONFIG.email}.`;
};

const io = new IntersectionObserver(entries => entries.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
}), { threshold: 0.05 });
$$('.reveal').forEach(el => io.observe(el));

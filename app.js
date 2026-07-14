const switches = document.querySelectorAll('.switch');
const toast = document.querySelector('.toast');
const navItems = document.querySelectorAll('.nav-item[data-page]');
const roomCards = document.querySelectorAll('.room-card');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

switches.forEach((switchButton) => {
  switchButton.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOn = switchButton.classList.toggle('on');
    const device = switchButton.dataset.device;
    showToast(`${device} turned ${isOn ? 'on' : 'off'}`);
  });
});

navItems.forEach((item) => item.addEventListener('click', () => {
  navItems.forEach((nav) => nav.classList.remove('active'));
  item.classList.add('active');
  if (item.dataset.page !== 'Overview') showToast(`${item.dataset.page} view is ready to customize`);
}));

roomCards.forEach((card) => card.addEventListener('click', () => {
  showToast(`${card.querySelector('h3').textContent} selected`);
}));

document.querySelector('.add-routine').addEventListener('click', () => showToast('New routine creator opened'));
document.querySelector('.full-width').addEventListener('click', () => showToast('Activity history loaded'));

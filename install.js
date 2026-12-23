if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(console.error);
}
const installButton = document.querySelector('#install');
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let invitation;
if (ios && !standalone) installButton.hidden = false;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  invitation = event;
  installButton.hidden = standalone;
});
installButton.onclick = async () => {
  if (!invitation) return alert('In Safari, tap Share, then Add to Home Screen and Add.');
  await invitation.prompt();
  invitation = null;
  installButton.hidden = true;
};
window.addEventListener('appinstalled', () => installButton.hidden = true);
function showConnection() {
  document.querySelector('#offline').hidden = navigator.onLine;
}
showConnection();
window.addEventListener('offline', showConnection);
window.addEventListener('online', showConnection);
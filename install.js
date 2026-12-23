if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(console.error);
}
const installButton = document.querySelector('#install');
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const adminApp = location.pathname === '/admin/';
installButton.textContent = adminApp ? 'Install Saathi Admin' : 'Install Saathi';
let invitation;
const appRoute = adminApp || location.pathname === '/customer/';
if (appRoute && !standalone) installButton.hidden = false;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  invitation = event;
  installButton.hidden = standalone || !appRoute;
});
installButton.onclick = async () => {
  if (!invitation) {
    return alert(ios
      ? 'In Safari, tap Share, then Add to Home Screen and Add.'
      : 'Open this page in Chrome or Edge. Choose Install app or Add to Home screen in the browser menu. Installation requires HTTPS or localhost.');
  }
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
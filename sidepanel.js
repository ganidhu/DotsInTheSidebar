const loginEl = document.getElementById('login');
const dotsEl = document.getElementById('dots');
const errEl = document.getElementById('err');
const DOTS_URL = 'https://chatgpt.com/dots/';

async function checkLogin() {
  try {
    const res = await fetch('https://chatgpt.com/api/auth/session', { credentials: 'include' });
    if (!res.ok) throw 0;
    const data = await res.json();
    if (data && (data.user || data.accessToken)) {
      loginEl.classList.remove('show');
      errEl.classList.remove('show');
      dotsEl.classList.remove('hidden');
      return true;
    }
    throw 0;
  } catch {
    dotsEl.classList.add('hidden');
    loginEl.classList.add('show');
    return false;
  }
}

function reloadDots() {
  errEl.classList.remove('show');
  dotsEl.src = DOTS_URL;
  checkLogin();
  setTimeout(() => {
    try {
      const url = new URL(dotsEl.src);
      if (url.origin === 'https://chatgpt.com') errEl.classList.add('show');
    } catch {}
  }, 6000);
}

document.getElementById('loginBtn').addEventListener('click', () => {
  chrome.tabs.create({ url: 'https://chatgpt.com/auth/login' });
});

document.getElementById('retryBtn').addEventListener('click', reloadDots);
document.getElementById('reloadBtn').addEventListener('click', reloadDots);
document.getElementById('openBtn').addEventListener('click', () => {
  chrome.tabs.create({ url: DOTS_URL });
});

checkLogin();

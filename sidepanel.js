const loginEl = document.getElementById('login');
const dotsEl = document.getElementById('dots');

async function checkLogin() {
  try {
    const res = await fetch('https://chatgpt.com/api/auth/session', { credentials: 'include' });
    if (!res.ok) throw 0;
    const data = await res.json();
    if (data && (data.user || data.accessToken)) {
      loginEl.classList.remove('show');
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

document.getElementById('loginBtn').addEventListener('click', () => {
  chrome.tabs.create({ url: 'https://chatgpt.com/auth/login' });
});

document.getElementById('retryBtn').addEventListener('click', async () => {
  dotsEl.src = 'https://chatgpt.com/dots/';
  await checkLogin();
});

checkLogin();

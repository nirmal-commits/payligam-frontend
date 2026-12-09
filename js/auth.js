const API_URL = 'https://YOUR-SERVICE.onrender.com/api/auth'; // your Render URL

async function call(path, { json, form } = {}) {
  const opts = { method: 'POST', headers: {} };
  if (json) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(json);
  } else if (form) {
    // @RequestParam accepts form-encoded bodies, which keeps the password out of the URL
    opts.headers['Content-Type'] = 'application/x-www-form-urlencoded';
    opts.body = new URLSearchParams(form);
  }
  let res;
  try { res = await fetch(API_URL + path, opts); }
  catch { throw new Error('Cannot reach the server. If it was idle, wait a minute and try again.'); }

  const text = await res.text();
  let data = text;
  try { data = JSON.parse(text); } catch {}
  if (!res.ok) throw new Error((data && data.message) || 'Something went wrong. Try again.');
  return data;
}

async function apiSignUp({ name, email, password }) {
  return call('/sign-up', { json: { name, email, password } });
}

async function apiSignIn({ email, password }) {
  const token = await call('/sign-in', { form: { email, password } }); // plain string
  return { email, name: email.split('@')[0], token: String(token).replace(/^"|"$/g, '') };
}

async function apiForgotPassword(email) {
  return call('/forgot-password', { form: { email } });
}

function apiSignOut() { localStorage.removeItem(SESSION_KEY); sessionStorage.removeItem(SESSION_KEY); }
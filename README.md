# Tidewell – Sign in / Sign up UI

Plain HTML, CSS and JavaScript. No install or build step.

## Run
Open `index.html` in a browser (or run `npx serve .`).

## Files
- `index.html`    sign in
- `signup.html`   create account
- `dashboard.html` placeholder page shown after signing in
- `css/styles.css` styles (light and dark mode)
- `js/auth.js`    validation and demo auth

## Connect your backend
Demo accounts are saved in the browser's localStorage. In `js/auth.js`, replace
`apiSignUp`, `apiSignIn` and `apiSignOut` with fetch() calls to your API.
Never store plain-text passwords in a real app.

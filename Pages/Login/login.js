
const card = document.getElementById("authCard");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const form = document.getElementById("authForm");

const password = document.getElementById("password");

const togglePassword =
  document.getElementById("togglePassword");

const formMessage =
  document.getElementById("formMessage");

const submitButton =
  document.getElementById("submitButton");

const signupNote =
  document.getElementById("signupNote");

let mode = "login";


// ==============================
// LOGIN / SIGNUP SWITCH
// ==============================

function setMode(nextMode) {

  mode = nextMode;

  const signingUp = mode === "signup";

  card.classList.toggle("is-signup", signingUp);

  loginTab.classList.toggle("active", !signingUp);

  signupTab.classList.toggle("active", signingUp);

  loginTab.setAttribute(
    "aria-selected",
    String(!signingUp)
  );

  signupTab.setAttribute(
    "aria-selected",
    String(signingUp)
  );

  submitButton.textContent = signingUp
    ? "Create My Account"
    : "Enter My World";

  signupNote.innerHTML = signingUp
    ? 'Already have an account? <a href="#" id="backToLogin">Log in.</a>'
    : 'New here? <a href="#" id="createAccount">Create an account.</a>';

  formMessage.textContent = "";

  password.autocomplete = signingUp
    ? "new-password"
    : "current-password";

  document.getElementById("fullName").required =
    signingUp;

  document.getElementById("forgotLink").style.visibility =
    signingUp ? "hidden" : "visible";

}


// TAB EVENTS

loginTab.addEventListener("click", () => {
  setMode("login");
});

signupTab.addEventListener("click", () => {
  setMode("signup");
});


// BOTTOM ACCOUNT LINK

signupNote.addEventListener("click", event => {

  if (event.target.closest("#createAccount")) {

    event.preventDefault();

    setMode("signup");

  }

  if (event.target.closest("#backToLogin")) {

    event.preventDefault();

    setMode("login");

  }

});


// ==============================
// SHOW / HIDE PASSWORD
// ==============================

togglePassword.addEventListener("click", () => {

  const showing = password.type === "text";

  password.type = showing ? "password" : "text";

  togglePassword.setAttribute(
    "aria-label",
    showing ? "Show password" : "Hide password"
  );

  document.getElementById("eyeIcon").innerHTML = showing

    ? '<path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/>'

    : '<path d="m3 3 18 18M10.6 6.1A10.7 10.7 0 0 1 12 6c6.1 0 9.5 6 9.5 6a16 16 0 0 1-3.1 3.7M6.2 6.2C3.8 7.7 2.5 12 2.5 12s3.4 6 9.5 6c1.2 0 2.3-.2 3.3-.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>';

});


// ==============================
// FORM VALIDATION
// ==============================

form.addEventListener("submit", event => {

  event.preventDefault();

  const email =
    document.getElementById("email").value.trim();

  const pass = password.value;

  const name =
    document.getElementById("fullName").value.trim();


  if (mode === "signup" && !name) {

    formMessage.textContent =
      "Please enter your name to create your account.";

    document.getElementById("fullName").focus();

    return;

  }


  if (
    !email ||
    !document.getElementById("email").checkValidity()
  ) {

    formMessage.textContent =
      "Please enter a valid email address.";

    document.getElementById("email").focus();

    return;

  }


  if (pass.length < 6) {

    formMessage.textContent =
      "Your password must be at least 6 characters.";

    password.focus();

    return;

  }


  formMessage.textContent = mode === "signup"

    ? "Your details look good — connect your sign-up service to continue."

    : "Welcome back — connect your authentication service to sign in.";

});


// ==============================
// FORGOT PASSWORD
// ==============================

document.getElementById("forgotLink")
  .addEventListener("click", event => {

    event.preventDefault();

    const email =
      document.getElementById("email").value.trim();

    formMessage.textContent = email

      ? "Password reset can be sent to " + email +
        " once email authentication is connected."

      : "Enter your email address first, then choose Forgot password.";

    if (!email) {
      document.getElementById("email").focus();
    }

});


// ==============================
// GOOGLE SIGN IN
// ==============================

document.getElementById("googleButton")
  .addEventListener("click", () => {

    formMessage.textContent =
      "Connect Google OAuth to enable this sign-in option.";

});


// ==============================
// AMBIENT MUSIC BUTTON
// ==============================

document.getElementById("soundButton")
  .addEventListener("click", event => {

    const button = event.currentTarget;

    const active =
      button.getAttribute("aria-pressed") === "true";

    button.setAttribute(
      "aria-pressed",
      String(!active)
    );

    button.style.background = active
      ? "rgba(255,255,255,.78)"
      : "rgba(217,233,238,.95)";

    button.title = active
      ? "Ambient sound off"
      : "Ambient sound on (add your audio source)";

});

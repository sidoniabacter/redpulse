import { ref } from "vue";

const LANGUAGE_STORAGE_KEY = "redpulse_language";
const SUPPORTED_LANGUAGES = ["ro", "en"];

const messages = {
  en: {
    "title.landing": "RedPulse | Give blood. Give life.",
    "title.login": "Login | RedPulse",
    "title.adminLogin": "Admin login | RedPulse",
    "title.home": "Welcome | RedPulse",
    "title.adminHome": "Staff area | RedPulse",
    "title.signup": "Create an account | RedPulse",
    "title.signupSuccess": "Account created | RedPulse",
    "title.recovery": "Reset password | RedPulse",
    "title.recoverySent": "Link sent | RedPulse",
    "language.label": "Select language",
    "brand.home": "RedPulse home",
    "landing.adminSignIn": "Admin sign in",
    "landing.eyebrow": "Give blood. Give life.",
    "landing.title": "Every drop can make a difference.",
    "landing.intro":
      "Choose how you would like to connect with the RedPulse community.",
    "landing.navLabel": "Choose how to sign in",
    "landing.donor": "Donor",
    "landing.donorDescription": "Help patients by giving blood when you can.",
    "landing.continueDonor": "Continue as a donor",
    "landing.patient": "Patient",
    "landing.patientDescription":
      "Find support from generous blood donors.",
    "landing.continuePatient": "Continue as a patient",
    "landing.relative": "Relative",
    "landing.relativeDescription":
      "Support a patient and help coordinate their request.",
    "landing.continueRelative": "Continue as a relative",
    "landing.footerBrand": "RedPulse · Making every donation count",
    "common.footerNote": "Together, we can help save lives.",
    "common.welcomeNote": "Together, we can help save lives.",
    "common.copyright": "RedPulse · Making every donation count",
    "common.demoNotice":
      "Demo prototype only. Sign-in is simulated in this browser; no credentials are sent to a server. Do not enter a real password.",
    "form.email": "E-mail address",
    "form.emailPlaceholder": "you@example.com",
    "form.password": "Password",
    "form.passwordPlaceholder": "Enter your password",
    "form.showPassword": "Show password",
    "form.hidePassword": "Hide password",
    "form.signingInAs": "Signing in as: {email}",
    "form.longPassword": "Long password",
    "form.shortPassword": "Short password",
    "form.forgotPassword": "Forgot your password?",
    "form.login": "Login",
    "form.loginRole": "Login role",
    "form.roleLabel": "I am logging in as",
    "form.signInAdmin": "Sign in as admin",
    "form.noAccount": "Don't have an account? Sign up",
    "form.hasAccount": "Already have an account? Sign in",
    "form.returnLogin": "Return to login",
    "form.returnPublicLogin": "Return to public login",
    "form.demoToggle": "Show demo account",
    "form.hideDemoToggle": "Hide demo account",
    "form.adminDemoToggle": "Show demo admin account",
    "form.hideAdminDemoToggle": "Hide demo admin account",
    "form.demoAccounts": "Demo accounts",
    "form.demoAdminAccount": "Demo admin account",
    "form.demoAccountDetails": "Demo account details",
    "form.demoAdminDetails": "Demo admin account details",
    "form.demoDonator": "Donor:",
    "form.demoPacient": "Patient:",
    "form.demoApartinator": "Relative:",
    "form.demoPassword": "Password for all:",
    "form.demoEmail": "E-mail:",
    "form.prototypeNote":
      "This prototype checks credentials in your browser only.",
    "form.emailMissing": "Please enter your e-mail address.",
    "form.emailInvalid":
      "Enter a valid e-mail address, such as name@example.com.",
    "form.passwordMissing": "Please enter your password.",
    "form.credentialsInvalid":
      "The e-mail address or password is incorrect.",
    "common.signedInRole": "Signed in role",
    "role.donator": "Donor",
    "role.pacient": "Patient",
    "role.apartinator": "Relative",
    "role.admin": "Administrator",
    "login.welcomeEyebrow": "Give blood. Give life.",
    "login.welcomeTitle": "Every drop can make a difference.",
    "login.welcomeDescription":
      "Sign in to stay connected with your community and the lives your generosity can touch.",
    "login.cardEyebrow": "Welcome back",
    "login.cardTitle": "Sign in to your account",
    "login.cardDescription": "Enter your details to continue.",
    "login.adminDemoLink": "Sign in as admin",
    "signup.welcomeEyebrow": "Give blood. Give life.",
    "signup.welcomeTitle": "A safer way to support patients.",
    "signup.welcomeDescription":
      "We connect donors with people who need support.",
    "signup.cardEyebrow": "Welcome",
    "signup.cardTitle": "Create an account",
    "signup.cardDescription": "Choose the role that suits you.",
    "signup.roleLabel": "Account type",
    "signup.fullName": "Full name",
    "signup.namePlaceholder": "Your name",
    "signup.email": "E-mail address",
    "signup.emailPlaceholder": "name@example.com",
    "signup.password": "Password",
    "signup.passwordPlaceholder": "Choose a password",
    "signup.terms": "I accept the terms and privacy policy",
    "signup.submit": "Create account",
    "signup.loginLink": "Already have an account? Sign in",
    "signupSuccess.cardEyebrow": "Welcome",
    "signupSuccess.cardTitle": "Account created",
    "signupSuccess.cardDescription": "Welcome to the RedPulse community.",
    "signupSuccess.createdFor": "Account created for {email}",
    "signupSuccess.nextStep":
      "Sign in with the e-mail and password you chose.",
    "signupSuccess.loginLink": "Go to sign in",
    "recovery.cardEyebrow": "Welcome",
    "recovery.cardTitle": "Reset your password",
    "recovery.cardDescription": "Get a secure link.",
    "recovery.email": "E-mail address",
    "recovery.emailPlaceholder": "name@example.com",
    "recovery.note":
      "You will receive a link if the address is associated with an account.",
    "recovery.submit": "Send reset link",
    "recovery.back": "Back to sign in",
    "recoverySent.cardDescription": "The link has been sent.",
    "recoverySent.confirmation": "Link sent to {email}",
    "recoverySent.nextStep":
      "Open your e-mail and follow the link. It expires in 30 minutes.",
    "admin.welcomeEyebrow": "Staff area",
    "admin.welcomeTitle": "Sign in to the staff area.",
    "admin.welcomeDescription":
      "This page is for RedPulse administrators. Donors and patients use the public login page.",
    "admin.cardEyebrow": "Admin sign in",
    "admin.cardTitle": "Sign in as administrator",
    "admin.cardDescription": "Enter your staff details to continue.",
    "admin.publicLoginLink": "Not staff? Donor login",
    "adminHome.welcomeTitle": "Welcome, administrator.",
    "adminHome.welcomeDescription":
      "This is the RedPulse staff area. Admin tools for managing donations will be added in a future version of the prototype.",
    "adminHome.cardEyebrow": "Admin login complete",
    "adminHome.cardTitle": "Welcome to the staff area",
    "adminHome.cardDescription":
      "This is a prototype staff home page. No account or session data is stored.",
    "adminHome.signedIn": "Signed in as:",
    "home.welcomeEyebrow": "Thank you for being here",
    "home.welcomeTitle": "Your generosity can change a life.",
    "home.welcomeDescription":
      "You are signed in to RedPulse. Every donation brings hope a little closer.",
    "home.cardEyebrow": "Login complete",
    "home.cardTitle": "Welcome to RedPulse",
    "home.cardDescription":
      "This is a prototype home page. No account or session data is stored.",
    "home.signedIn": "Signed in as:",
  },
  ro: {
    "title.landing": "RedPulse | Donează sânge. Oferă viață.",
    "title.login": "Autentificare | RedPulse",
    "title.adminLogin": "Autentificare administrator | RedPulse",
    "title.home": "Bun venit | RedPulse",
    "title.adminHome": "Zona personalului | RedPulse",
    "title.signup": "Creează un cont | RedPulse",
    "title.signupSuccess": "Cont creat | RedPulse",
    "title.recovery": "Resetează parola | RedPulse",
    "title.recoverySent": "Link trimis | RedPulse",
    "language.label": "Selectează limba",
    "brand.home": "Pagina principală RedPulse",
    "landing.adminSignIn": "Autentificare administrator",
    "landing.eyebrow": "Donează sânge. Oferă viață.",
    "landing.title": "Fiecare picătură poate face diferența.",
    "landing.intro":
      "Alege cum dorești să te alături comunității RedPulse.",
    "landing.navLabel": "Alege cum dorești să continui",
    "landing.donor": "Donator",
    "landing.donorDescription":
      "Ajută pacienții donând sânge atunci când poți.",
    "landing.continueDonor": "Continuă ca donator",
    "landing.patient": "Pacient",
    "landing.patientDescription":
      "Găsește sprijinul donatorilor generoși.",
    "landing.continuePatient": "Continuă ca pacient",
    "landing.relative": "Aparținător",
    "landing.relativeDescription":
      "Sprijină un pacient și ajută la gestionarea cererii sale.",
    "landing.continueRelative": "Continuă ca aparținător",
    "landing.footerBrand": "RedPulse · Fiecare donație contează",
    "common.footerNote": "Împreună, putem salva vieți.",
    "common.welcomeNote": "Împreună, putem salva vieți.",
    "common.copyright": "RedPulse · Fiecare donație contează",
    "common.demoNotice":
      "Doar un prototip demonstrativ. Autentificarea este simulată în acest browser; datele nu sunt trimise către un server. Nu introduce o parolă reală.",
    "form.email": "Adresă de e-mail",
    "form.emailPlaceholder": "nume@exemplu.ro",
    "form.password": "Parolă",
    "form.passwordPlaceholder": "Introdu parola",
    "form.showPassword": "Afișează parola",
    "form.hidePassword": "Ascunde parola",
    "form.signingInAs": "Te autentifici ca: {email}",
    "form.longPassword": "Parolă lungă",
    "form.shortPassword": "Parolă scurtă",
    "form.forgotPassword": "Ai uitat parola?",
    "form.login": "Autentificare",
    "form.loginRole": "Rol pentru autentificare",
    "form.roleLabel": "Mă autentific ca",
    "form.signInAdmin": "Autentificare ca administrator",
    "form.noAccount": "Nu ai cont? Creează un cont",
    "form.hasAccount": "Ai deja un cont? Autentificare",
    "form.returnLogin": "Înapoi la autentificare",
    "form.returnPublicLogin": "Înapoi la autentificarea publică",
    "form.demoToggle": "Afișează conturile demonstrative",
    "form.hideDemoToggle": "Ascunde conturile demonstrative",
    "form.adminDemoToggle": "Afișează contul demonstrativ de administrator",
    "form.hideAdminDemoToggle": "Ascunde contul demonstrativ de administrator",
    "form.demoAccounts": "Conturi demonstrative",
    "form.demoAdminAccount": "Cont demonstrativ de administrator",
    "form.demoAccountDetails": "Detalii conturi demonstrative",
    "form.demoAdminDetails": "Detalii cont demonstrativ de administrator",
    "form.demoDonator": "Donator:",
    "form.demoPacient": "Pacient:",
    "form.demoApartinator": "Aparținător:",
    "form.demoPassword": "Parola pentru toate:",
    "form.demoEmail": "E-mail:",
    "form.prototypeNote":
      "Acest prototip verifică datele doar în browserul tău.",
    "form.emailMissing": "Introdu adresa de e-mail.",
    "form.emailInvalid":
      "Introdu o adresă de e-mail validă, de exemplu nume@exemplu.ro.",
    "form.passwordMissing": "Introdu parola.",
    "form.credentialsInvalid":
      "Adresa de e-mail sau parola este incorectă.",
    "common.signedInRole": "Rol autentificat",
    "role.donator": "Donator",
    "role.pacient": "Pacient",
    "role.apartinator": "Aparținător",
    "role.admin": "Administrator",
    "login.welcomeEyebrow": "Donează sânge. Oferă viață.",
    "login.welcomeTitle": "Fiecare picătură poate face diferența.",
    "login.welcomeDescription":
      "Autentifică-te pentru a rămâne aproape de comunitate și de oamenii pe care îi poți ajuta.",
    "login.cardEyebrow": "Bine ai revenit",
    "login.cardTitle": "Autentifică-te în cont",
    "login.cardDescription": "Introdu datele pentru a continua.",
    "login.adminDemoLink": "Autentificare ca administrator",
    "signup.welcomeEyebrow": "Donează sânge. Oferă viață.",
    "signup.welcomeTitle": "O modalitate mai sigură de a sprijini pacienții.",
    "signup.welcomeDescription":
      "Conectăm donatorii cu oamenii care au nevoie de sprijin.",
    "signup.cardEyebrow": "Bine ai venit",
    "signup.cardTitle": "Creează un cont",
    "signup.cardDescription": "Alege rolul potrivit.",
    "signup.roleLabel": "Tip de cont",
    "signup.fullName": "Nume complet",
    "signup.namePlaceholder": "Numele tău",
    "signup.email": "Adresă de e-mail",
    "signup.emailPlaceholder": "nume@exemplu.ro",
    "signup.password": "Parolă",
    "signup.passwordPlaceholder": "Alege o parolă",
    "signup.terms": "Accept termenii și politica de confidențialitate",
    "signup.submit": "Creează contul",
    "signup.loginLink": "Ai deja cont? Autentificare",
    "signupSuccess.cardEyebrow": "Bine ai venit",
    "signupSuccess.cardTitle": "Cont creat",
    "signupSuccess.cardDescription": "Bun venit în comunitatea RedPulse.",
    "signupSuccess.createdFor": "Cont creat pentru {email}",
    "signupSuccess.nextStep": "Autentifică-te cu e-mailul și parola alese.",
    "signupSuccess.loginLink": "Mergi la autentificare",
    "recovery.cardEyebrow": "Bine ai venit",
    "recovery.cardTitle": "Resetează parola",
    "recovery.cardDescription": "Primește un link securizat.",
    "recovery.email": "Adresă de e-mail",
    "recovery.emailPlaceholder": "nume@exemplu.ro",
    "recovery.note":
      "Vei primi un link dacă adresa este asociată unui cont.",
    "recovery.submit": "Trimite linkul de resetare",
    "recovery.back": "Înapoi la autentificare",
    "recoverySent.cardDescription": "Linkul a fost trimis.",
    "recoverySent.confirmation": "Link trimis către {email}",
    "recoverySent.nextStep":
      "Deschide e-mailul și urmează linkul. Expiră în 30 de minute.",
    "admin.welcomeEyebrow": "Zona personalului",
    "admin.welcomeTitle": "Autentifică-te în zona personalului.",
    "admin.welcomeDescription":
      "Această pagină este pentru administratorii RedPulse. Donatorii și pacienții folosesc pagina publică de autentificare.",
    "admin.cardEyebrow": "Autentificare administrator",
    "admin.cardTitle": "Autentificare ca administrator",
    "admin.cardDescription": "Introdu datele de personal pentru a continua.",
    "admin.publicLoginLink": "Nu ești administrator? Autentificare donator",
    "adminHome.welcomeTitle": "Bun venit, administrator.",
    "adminHome.welcomeDescription":
      "Aceasta este zona personalului RedPulse. Instrumentele pentru gestionarea donațiilor vor fi adăugate într-o versiune viitoare a prototipului.",
    "adminHome.cardEyebrow": "Autentificare administrator finalizată",
    "adminHome.cardTitle": "Bun venit în zona personalului",
    "adminHome.cardDescription":
      "Aceasta este o pagină demonstrativă. Datele contului și ale sesiunii nu sunt salvate.",
    "adminHome.signedIn": "Autentificat ca:",
    "home.welcomeEyebrow": "Îți mulțumim că ești aici",
    "home.welcomeTitle": "Generozitatea ta poate schimba o viață.",
    "home.welcomeDescription":
      "Ești autentificat în RedPulse. Fiecare donație aduce speranța mai aproape.",
    "home.cardEyebrow": "Autentificare finalizată",
    "home.cardTitle": "Bun venit la RedPulse",
    "home.cardDescription":
      "Aceasta este o pagină demonstrativă. Datele contului și ale sesiunii nu sunt salvate.",
    "home.signedIn": "Autentificat ca:",
  },
};

export function getLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(savedLanguage) ? savedLanguage : "ro";
  } catch (error) {
    console.error("Could not read the saved language preference.", error);
    return "ro";
  }
}

export function translate(key, language = getLanguage(), replacements = {}) {
  const message = messages[language]?.[key];
  if (!message) {
    throw new Error(`Missing ${language} translation for "${key}".`);
  }

  return Object.entries(replacements).reduce(
    (text, [name, value]) => text.replace(`{${name}}`, value),
    message,
  );
}

export function useLanguage() {
  const language = ref(getLanguage());
  document.documentElement.lang = language.value;

  function setLanguage(nextLanguage) {
    if (!SUPPORTED_LANGUAGES.includes(nextLanguage)) {
      throw new RangeError(`Unsupported language: ${nextLanguage}`);
    }

    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    language.value = nextLanguage;
    document.documentElement.lang = nextLanguage;
  }

  return {
    language,
    setLanguage,
    t: (key, replacements) => translate(key, language.value, replacements),
  };
}

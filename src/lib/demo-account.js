import { ref } from "vue";

// Cont demonstrativ partajat de paginile de profil și de grupa de sânge.
// Valorile sunt date de prezentare, salvate în localStorage sub
// PROFILE_STORAGE_KEY, ca modificările (nume, oraș, grupă de sânge) să
// supraviețuiască unei reîncărcări în acest browser. Nimic nu este trimis
// către un server; e-mailul demonstrativ per rol rămâne în vizualizări.

const PROFILE_STORAGE_KEY = "redpulse_profile";

// Valorile din machetă; servesc și ca valori de rezervă când localStorage
// nu este disponibil sau conține date invalide.
const defaultProfile = {
  name: "Andrei Popescu",
  bloodGroup: "A+",
  city: "Cluj-Napoca",
};

function loadProfile() {
  try {
    const saved = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!saved) {
      return { ...defaultProfile };
    }
    const parsed = JSON.parse(saved);
    return { ...defaultProfile, ...parsed };
  } catch (error) {
    console.error("Could not read the saved demo profile.", error);
    return { ...defaultProfile };
  }
}

// Profilul unic reactiv; fiecare pagină care îl importă se reafișează la
// orice modificare.
export const demoProfile = ref(loadProfile());

function saveProfile() {
  try {
    window.localStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify(demoProfile.value),
    );
  } catch (error) {
    console.error("Could not save the demo profile.", error);
  }
}

// Aplică modificări de câmpuri (formularul de profil) și le salvează.
export function updateDemoProfile(changes) {
  Object.assign(demoProfile.value, changes);
  saveProfile();
}

// E-mailul demonstrativ al rolului; conturile demonstrative din pagina de
// autentificare folosesc aceleași adrese.
export function demoEmailForRole(role) {
  if (role === "pacient") return "pacient@redpulse.test";
  if (role === "apartinator") return "apartinator@redpulse.test";
  if (role === "admin") return "admin@redpulse.test";
  return "donor@redpulse.test";
}

// Copy the web app configuration from your own Firebase project here.
// These public identifiers are not administrator credentials.
export const firebaseConfig = {
  apiKey: "AIzaSyB2l1ekLYg1l3uSs0djRmMjP9vaxd6zRZ8",
  authDomain: "privacy-escape-group8.firebaseapp.com",
  projectId: "privacy-escape-group8",
  storageBucket: "privacy-escape-group8.firebasestorage.app",
  messagingSenderId: "884002573237",
  appId: "1:884002573237:web:4c29bd969abca962dfe7fc"
};
export async function connectFirebase() {
  if (Object.values(firebaseConfig).some(v => !v || v === 'REPLACE_ME')) throw new Error('Firebase is not configured yet.');
  const base = 'https://www.gstatic.com/firebasejs/11.10.0/';
  const [app, auth, db] = await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
  const instance = app.getApps().length ? app.getApp() : app.initializeApp(firebaseConfig);
  const authentication = auth.getAuth(instance);
  await auth.setPersistence(authentication, auth.browserSessionPersistence);
  await authentication.authStateReady();
  return {auth, db, authentication, store:db.getFirestore(instance)};
}

export const environment = {
  production: false,
  firebase: {
    apiKey: "AIzaSyDiVvmjK1CtT_n5MvBWl6IdWiFRQDO8EHI",
  authDomain: "vinh-thinh-web.firebaseapp.com",
  projectId: "vinh-thinh-web",
  storageBucket: "vinh-thinh-web.firebasestorage.app",
  messagingSenderId: "1096567755367",
  appId: "1:1096567755367:web:ac2970b41263667c827ac2",
  measurementId: "G-RLZKCT8QTS"
  },
};

export function isFirebaseConfigured(): boolean {
  return environment.firebase.projectId !== 'YOUR_PROJECT_ID';
}

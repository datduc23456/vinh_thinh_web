// Sao chép file này thành environment.ts và environment.prod.ts
// Lấy config tại: Firebase Console → Project settings → Your apps → Web app

export const environment = {
  production: false,
  firebase: {
    apiKey: 'AIza...',
    authDomain: 'my-project.firebaseapp.com',
    projectId: 'my-project',
    storageBucket: 'my-project.appspot.com',
    messagingSenderId: '123456789',
    appId: '1:123456789:web:abc123',
  },
};

import{initializeApp}from"firebase/app";




const firebaseConfig = {
  apiKey: "AIzaSyD7o1hyATsG0QEjLTx822ZLaayksWigyw8",
  authDomain: "e-web-25b8c.firebaseapp.com",
  databaseURL: "https://e-web-25b8c-default-rtdb.firebaseio.com",
  projectId: "e-web-25b8c",
  storageBucket: "e-web-25b8c.firebasestorage.app",
  messagingSenderId: "850087962731",
  appId: "1:850087962731:web:e065c04672a6c4c7dda92e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
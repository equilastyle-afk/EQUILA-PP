import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
    getFunctions
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";


const firebaseConfig = {
    apiKey: "AIzaSyDyW9dBWksCTP_B_1jlOT79CJV1Eir38NU",
    authDomain: "equila-pay.firebaseapp.com",
    projectId: "equila-pay",
    storageBucket: "equila-pay.firebasestorage.app",
    messagingSenderId: "1036278306514",
    appId: "1:1036278306514:web:94ddd9ad3e3c482900bf0b",
    measurementId: "G-D815Q6Y1XJ"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

const functions = getFunctions(
    app,
    "us-central1"
);


export {
    app,
    auth,
    db,
    functions
};
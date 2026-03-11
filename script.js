// Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyDd4amFamHHCdmjT48k86BPttc_syP9U50",
  authDomain: "password-strength-checke-f2b12.firebaseapp.com",
  projectId: "password-strength-checke-f2b12",
  storageBucket: "password-strength-checke-f2b12.firebasestorage.app",
  messagingSenderId: "1047531507699",
  appId: "1:1047531507699:web:ed932a85d5644cd6b14c86",
  measurementId: "G-FH0ESG462W"
};

// initialize firebase
firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

function checkPassword(){

let password = document.getElementById("password").value;
let result = document.getElementById("result");

let strength = "Weak";

if(password.length >= 6 && password.match(/[0-9]/)){
strength = "Medium";
}

if(password.match(/[A-Z]/) && password.match(/[0-9]/) && password.match(/[@$!%*?&]/)){
strength = "Strong";
}

result.innerHTML = "Password Strength: " + strength;

// Save to Firebase database
db.collection("password_checks").add({
password: password,
strength: strength,
time: new Date()
})
.then(() => {
console.log("Saved to Firebase");
})
.catch((error) => {
console.log(error);
});

}
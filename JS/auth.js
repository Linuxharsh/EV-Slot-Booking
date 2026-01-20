import { auth, db } from './firebase.js';
import './logger.js';

function register() {
  // Registration logic here
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;

  auth.createUserWithEmailAndPassword(email, password)
  .then((userCredential) => {
    const user = userCredential.user;
    return db.collection("users").doc(user.uid).set({
      role: role,
      email: email
    });
  })
  .then(() => {
    logAction('user registered', email);
    alert('Registration successful!');
    window.location.href = 'login.html';
  })
  .catch((error) => alert(error.message));
}
function login (){
  // Login logic here
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  auth.signInWithEmailAndPassword(email, password)
  .then(res => {
    return db.collection("users").doc(res.user.uid).get();
  })
  .then(doc => {
    logAction('LOGIN', email);
    if(doc.data().role === 'admin'){
      window.location.href = 'admin.html';
    }else{
      window.location.href = 'user.html';
    }
  })
  .catch(error => alert(error.message));
}

function logout() {
  auth.signOut().then(() => {
    window.location.href = 'first.html';
  }).catch((error) => {
    alert(error.message);
  });
}
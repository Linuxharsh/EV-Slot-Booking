import { db } from './firebase.js';

function loadBunk() {
  db.collection('bunks').onSnapshot((snapshot) => {
    const list = document.getElementById('bunks');
    list.innerHTML = '';
    snapshot.forEach(doc => {
      const b = doc.data();
      list.innerHTML += `<div class='card'><h3>${b.name}</h3>
      <p>address: ${b.address}</p>
      <p>available slots: ${b.available}</p></div>`;
    });
  });
}
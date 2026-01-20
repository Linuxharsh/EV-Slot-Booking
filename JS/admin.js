import { db } from './firebase.js';
import './logger.js';

function addBunk() {
  const name = document.getElementById('name').value;
  const address = document.getElementById('address').value;
  const slots = document.getElementById('slots').value;

  db.collection('bunks').add({
    name: name,
    address: address,
    slots: Number(slots),
    available: Number(slots),
  }).then(() => {
    logAction('Add Bunk', name);
    alert('Bunk added successfully!');
  }).catch((error) => alert(error.message));
}
function logAction(action, user) {
  console.log(`${action} by ${user} at ${new Date().toISOString()}`);
}
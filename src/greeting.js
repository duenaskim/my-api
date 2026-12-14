function buildGreeting(name) {
  if (!name || !name.trim()) throw new Error('Name is required');
  return `Hello, ${name.trim()}!`;
}
module.exports = { buildGreeting };
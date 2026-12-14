const { buildGreeting } = require('../src/greeting');

test('builds a greeting', () => {
  expect(buildGreeting('Ana')).toBe('Hello, Ana!');
});

test('throws on empty name', () => {
  expect(() => buildGreeting('  ')).toThrow('Name is required');
});
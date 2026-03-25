module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/data/**'
  ],
  verbose: true,
  silent: false,
  testTimeout: 10000
};

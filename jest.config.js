module.exports = {
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^~/(.*)$': '<rootDir>/$1',
    '^vue$': 'vue/dist/vue.common.js',
  },
  moduleFileExtensions: ['js', 'vue', 'json'],
  transform: {
    '^.+\\.js$': 'babel-jest',
    '.*\\.(vue)$': 'vue-jest',
  },
  collectCoverage: true,
  collectCoverageFrom: [
    '<rootDir>/api/**/*',
    '!<rootDir>/api/dataUrl.js',
    '<rootDir>/components/**/*',
    '<rootDir>/pages/**/*',
    '<rootDir>/store/**/*',
    '<rootDir>/util/**/*',
  ],
  coverageReporters: ['json', 'lcov', 'text', 'clover', 'text-summary'],
  setupFiles: ['<rootDir>/jestSetupFile.js'],
}

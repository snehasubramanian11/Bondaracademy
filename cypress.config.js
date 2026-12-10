
const { defineConfig } = require('cypress');

module.exports = defineConfig({

  reporter: 'cypress-mochawesome-reporter',

  reporterOptions: {
    reportDir: 'cypress/reports/mochawesome',
    reportFilename: 'mochawesome',
    overwrite: true,
    html: false,
    json: true,
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
      saveJson: true
  },

  e2e: {
    baseUrl: 'https://playground.bondaracademy.com',

    specPattern: 'cypress/e2e/**/*.cy.js',

    supportFile: 'cypress/support/e2e.js',

    viewportWidth: 1366,
    viewportHeight: 768,

    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,

    video: true,
    videoCompression: true,

    screenshotOnRunFailure: true,

    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',

    retries: {
      runMode: 1,
      openMode: 0
    },

    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    }
  }
});

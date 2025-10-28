const { defineConfig } = require("cypress");

module.exports = defineConfig({
  chromeWebSecurity: false,
  modifyObstructiveCode: true,
  e2e: {
    setupNodeEvents(on, config) {
    on('before:browser:launch', (browser = {}, launchOptions) => { // config ini dipakai untuk mengurangi deteksi anti-bot saat menjalankan Cypress di browser Chrome.
        if (browser.name === 'chrome') {
          launchOptions.args.push('--disable-blink-features=AutomationControlled')
        }
        return launchOptions ;
    });
    },

    specPattern: [
      'cypress/LearningOne/TestStore/*.js',
      'cypress/LearningOne/Katalon/*.js',
      'cypress/LearningOne/Cypress/*.js',
  ]
  },
});

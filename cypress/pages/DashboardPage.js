class DashboardPage {
  visitDashboard() {
    cy.visit('/pages/iot-dashboard');
  }
  verifyDashboardURL() {
    cy.url().should('include', '/pages/iot-dashboard');
  }

  verifyDashboardHeading() {
    cy.contains('span', 'Playground').should('be.visible');
  }
  getDeviceCard(deviceName) {
    return cy.contains('nb-card .details .title', deviceName)
      .closest('nb-card');
  }

  verifyDevice(deviceName) {
    this.getDeviceCard(deviceName).should('be.visible');
  }
  verifyDeviceStatus(deviceName) {
    this.getDeviceCard(deviceName)
      .find('.details .status')
      .invoke('text')
      .should('match', /^\s*(ON|OFF)\s*$/);
  }

  verifyDeviceOff(deviceName) {
    this.getDeviceCard(deviceName)
      .should('have.class', 'off');

    this.getDeviceCard(deviceName)
      .find('.details .status')
      .should('have.text', 'OFF');
  }

  verifyDeviceOn(deviceName) {
    this.getDeviceCard(deviceName)
      .find('.details .status')
      .should('have.text', 'ON');
  }
  verifyTemperatureTab() {
    cy.contains('.tab-text', 'Temperature')
      .should('be.visible');
  }

  clickTemperatureTab() {
    cy.contains('.tab-text', 'Temperature').click();
  }

  verifyHumidityTab() {
    cy.contains('.tab-text', 'Humidity')
      .should('be.visible');
  }

  clickHumidityTab() {
    cy.contains('.tab-text', 'Humidity').click();
  }
  verifyElectricityConsumption() {
    cy.contains('Electricity Consumption')
      .should('be.visible');
  }

  verifyConsumptionLabels() {
    cy.contains('Consumed').should('be.visible');
    cy.contains('Spent').should('be.visible');
  }

  verifyYearOptions() {
    cy.contains('2015').should('be.visible');
    cy.contains('2016').should('be.visible');
    cy.contains('2017').should('be.visible');
  }
  verifyThemeDropdown() {
    cy.contains('button.select-button', 'Light')
      .should('be.visible');
  }

  openThemeDropdown() {
    cy.contains('button.select-button', 'Light')
      .should('be.visible')
      .click();
  }

  verifyThemeOptions() {
    cy.get('nb-option')
      .should('be.visible');
  }
  verifySecurityCameras() {
    cy.contains('nb-card-header', 'Security Cameras')
      .should('be.visible');
  }
  clickSingleView() {
    cy.get('.single-view-button')
      .should('be.visible')
      .click();
  }
  clickGridView() {
    cy.get('.grid-view-button')
      .should('be.visible')
      .click();
  }
  getSocialIcon(platform) {
    return cy.get(`.socials .ion-social-${platform}`);
  }

  verifySocialIcon(platform) {
    this.getSocialIcon(platform)
      .scrollIntoView()
      .should('be.visible');
  }

  verifySocialLink(platform, expectedURL) {
    this.getSocialIcon(platform)
      .should('have.attr', 'href', expectedURL);
  }

  verifySocialLinkTarget(platform) {
    this.getSocialIcon(platform)
      .should('have.attr', 'target', '_blank');
  }
  verifySidebarMenu(menuName) {
    cy.contains(menuName)
      .should('be.visible');
  }
}

export default DashboardPage;

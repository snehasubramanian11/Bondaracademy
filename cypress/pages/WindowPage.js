class WindowPage {
  visitWindowPage() {
    cy.visit('/pages/modal-overlays/window');
    cy.get('nb-card', { timeout: 30000 })
      .should('be.visible');
  }
  verifyWindowPageURL() {
    cy.url().should('include', '/pages/modal-overlays/window');
  }
  clickOpenWindowForm() {
    cy.contains('button', 'Open window form', {
      matchCase: false
    })
      .should('be.visible')
      .click();
  }
  clickOpenWindowWithoutBackdrop() {
    cy.contains('button', 'Open window without backdrop', {
      matchCase: false
    })
      .should('be.visible')
      .click();
  }
  clickOpenShadowWindow() {
    cy.get('window-shadow', { timeout: 10000 })
      .should('be.visible')
      .click('center');
  }
  clickOpenHomepageInNewTab() {
    cy.contains('button', 'Open homepage in a new tab', {
      matchCase: false
    })
      .should('be.visible')
      .click();
  }
  verifyWindowButtons() {
    cy.contains('button', 'Open window form', {
      matchCase: false
    }).should('be.visible');
    cy.contains('button', 'Open window without backdrop', {
      matchCase: false
    }).should('be.visible');
    cy.contains('button', 'Open homepage in a new tab', {
      matchCase: false
    }).should('be.visible');
    cy.get('window-shadow')
      .should('be.visible');
  }
}
export default new WindowPage();

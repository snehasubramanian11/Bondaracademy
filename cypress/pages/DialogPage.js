class DialogPage {
  visitDialog() {
    cy.visit('/pages/modal-overlays/dialog');
    cy.url().should('include', '/pages/modal-overlays/dialog');
  }
  openDialog(buttonText, timeout = 10000) {
    cy.contains('button', buttonText, {
      matchCase: false,
      timeout
    })
      .should('be.visible')
      .click();
  }
  getIframeBody() {
    return cy.get('iframe[data-cy="esc-close-iframe"]')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap);
  }
  openIframeDialog(buttonText) {
    this.getIframeBody()
      .contains('button', buttonText, { matchCase: false })
      .should('be.visible')
      .click();
  }
  verifyDialogVisible(timeout = 10000) {
    cy.get('nb-dialog-container', { timeout })
      .should('be.visible');
  }
  clickOk() {
    cy.get('nb-dialog-container')
      .contains('button', 'OK', { matchCase: false })
      .should('be.visible')
      .click();
  }
  dismissDialog() {
    cy.get('nb-dialog-container')
      .contains('button', 'Dismiss Dialog', { matchCase: false })
      .should('be.visible')
      .click();
  }
  verifyDialogClosed() {
    cy.get('nb-dialog-container').should('not.exist');
  }
  clickBackdrop() {
    cy.get('.cdk-overlay-backdrop')
      .should('be.visible')
      .click({ force: true });
  }
submitRandomDialogName(name) {
  cy.contains('button', 'Enter Name', {
    matchCase: false
  })
    .should('be.visible')
    .click();
  cy.get('nb-dialog-container')
    .should('be.visible');
  cy.get('ngx-dialog-name-prompt input[placeholder="Name"]')
    .should('be.visible')
    .type(name);
  cy.get('ngx-dialog-name-prompt')
    .contains('button', 'Submit')
    .click();
  cy.get('nb-dialog-container')
    .should('not.exist');
  cy.get('nb-card.form-input-card ul')
    .should('contain.text', name);
}
}
export default new DialogPage();

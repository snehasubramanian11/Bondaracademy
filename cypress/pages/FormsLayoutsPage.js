class FormsLayoutsPage {
  visitFormsLayouts() {
    cy.visit('/pages/forms/layouts');
  }
  verifyPageURL() {
    cy.url().should('include', '/pages/forms/layouts');
  }
  verifyPageLoaded() {
    cy.get('body').should('be.visible');
  }
  getCards() {
    return cy.get('nb-card');
  }

  verifyCardsDisplayed() {
    this.getCards().should('have.length.greaterThan', 0);
  }
  getInputFields() {
    return cy.get('input:visible');
  }

  verifyInputFields() {
    this.getInputFields().should('have.length.greaterThan', 0);
  }
  getButtons() {
    return cy.get('button:visible');
  }
  verifyButtonsDisplayed() {
    this.getButtons().should('have.length.greaterThan', 0);
  }
  getTextAreas() {
    return cy.get('textarea:visible');
  }
  enterText(selector, value) {
    cy.get(selector).clear().type(value);
  }
  clickButton(selector) {
    cy.get(selector).click();
  }
  submitInlineForm(name, email) {
    cy.contains('nb-card', 'Inline form').as('inlineForm');
    cy.get('@inlineForm').find('input[placeholder="Jane Doe"]').type(name).should('have.value', name);
    cy.get('@inlineForm').find('input[placeholder="Email"]').type(email).should('have.value', email);
    cy.get('@inlineForm').contains('Remember me').click();
    cy.get('@inlineForm').find('button[type="submit"]').click().should('be.visible');
  }

  submitUsingTheGridForm(email, password) {
    cy.contains('nb-card', 'Using the Grid').as('gridForm');
    cy.get('@gridForm').find('input#inputEmail1').type(email).should('have.value', email);
    cy.get('@gridForm').find('input#inputPassword2').type(password);
    cy.get('@gridForm').contains('Option 1').click();
    cy.get('@gridForm').find('input#radio1').should('be.checked');
    cy.get('@gridForm').contains('button', 'Sign in').click();
  }

  submitBasicForm(email, password) {
    cy.contains('nb-card', 'Basic form').as('basicForm');
    cy.get('@basicForm').find('#exampleInputEmail1').type(email);
    cy.get('@basicForm').find('#exampleInputPassword1').type(password);
    cy.get('@basicForm').contains('Check me out').click();
    cy.get('@basicForm').contains('button', 'Submit').click();
  }
}

export default FormsLayoutsPage;

class RegisterPage {
  visitRegisterPage() {
    cy.visit('/auth/register');
  }
  getPageHeading() {
    return cy.contains('h1, h2, h3', 'Register');
  }
  getBackButton() {
    return cy.get('a, button').filter(':has(svg)').first();
  }
  getFullNameInput() {
    return cy.get('input[placeholder="Full name"]');
  }
  getFullNameError() {
    return cy.contains(
      'p.caption.status-danger',
      'Full name should contains from 4 to 50 characters'
    );
  }
  getEmailInput() {
    return cy.get('input[placeholder="Email address"]');
  }
  getEmailError() {
    return cy.contains(
      'p.caption.status-danger',
      'Email should be the real one!'
    );
  }
  getPasswordInput() {
    return cy.get('input[placeholder="Password"]');
  }
  getPasswordError() {
    return cy.contains(
      'p.caption.status-danger',
      'Password should contain from 4 to 50 characters'
    );
  }
  getRepeatPasswordInput() {
    return cy.get('input[placeholder="Confirm Password"]');
  }
  getRepeatPasswordError() {
    return cy.get('nb-register p.caption.status-danger')
      .filter(':contains("Password")');
  }
  getTermsCheckbox() {
    return cy.get('input[type="checkbox"]');
  }
  getTermsLink() {
    return cy.contains('a', 'Terms & Conditions');
  }
  getRegisterButton() {
    return cy.contains('button', 'Register');
  }
  getRegistrationAlert() {
    return cy.get('nb-alert');
  }
  enterFullName(name) {
    this.getFullNameInput().clear().type(name);
  }
  enterEmail(email) {
    this.getEmailInput().clear().type(email);
  }
  enterPassword(password) {
    this.getPasswordInput().clear().type(password);
  }
  enterConfirmPassword(password) {
    this.getRepeatPasswordInput().clear().type(password);
  }
  acceptTerms() {
    this.getTermsCheckbox().check({ force: true });
  }
  rejectTerms() {
    this.getTermsCheckbox().uncheck({ force: true });
  }
  fillRegisterForm(
    name,
    email,
    password,
    confirmPassword,
    acceptTerms = true
  ) {
    this.enterFullName(name);
    this.enterEmail(email);
    this.enterPassword(password);
    this.enterConfirmPassword(confirmPassword);
    if (acceptTerms) {
      this.acceptTerms();
    }
  }
  verifyRegisterPageURL() {
    cy.url().should('include', '/auth/register');
  }
  verifyRegisterPageLoaded() {
    this.getPageHeading().should('be.visible');
    this.getRegisterButton().should('be.visible');
  }
  verifyRegisterButtonDisabled() {
    this.getRegisterButton().should('be.disabled');
  }
  verifyRegisterButtonEnabled() {
    this.getRegisterButton().should('be.enabled');
  }
  verifyAllFieldsDisplayed() {
    this.getFullNameInput().should('be.visible');
    this.getEmailInput().should('be.visible');
    this.getPasswordInput().should('be.visible');
    this.getRepeatPasswordInput().should('be.visible');
    this.getTermsCheckbox().should('exist');
  }
}
export default new RegisterPage();

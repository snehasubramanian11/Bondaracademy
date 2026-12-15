
class LoginPage {
  visitLoginPage() {
    cy.visit('/auth/login');
  }

  visitLoginPageClean() {
    cy.clearCookies();

    cy.visit('/auth/login', {
      onBeforeLoad: (win) => {
        win.localStorage.clear();
        win.sessionStorage.clear();
      }
    });
  }

  verifyDashboard() {
    cy.url().should('not.include', '/auth/login');
    cy.contains('Nick Jones').should('be.visible');
  }

  getLoginComponent() {
    return cy.get('nb-login');
  }

  getEmailField() {
    return this.getLoginComponent().find('input').eq(0);
  }

  getPasswordField() {
    return this.getLoginComponent().find('input').eq(1);
  }

  getLoginButton() {
    return this.getLoginComponent().contains('button', 'Log In');
  }

  verifyLoginPageURL() {
    cy.url().should('include', '/auth/login');
  }

  verifyLoginPageLoaded() {
    this.getLoginComponent().should('be.visible');
    cy.get('#title').should('have.text', 'Login');
    cy.contains('Hello! Log in with your email.')
      .should('be.visible');
  }

  verifyInputFieldsDisplayed() {
    this.getEmailField().should('be.visible');
    this.getPasswordField().should('be.visible');
  }

  enterEmail(email) {
    this.getEmailField().clear().type(email);
  }

  enterPassword(password) {
    this.getPasswordField().clear().type(password);
  }

  clickLoginButton() {
    this.getLoginButton().click();
  }

  login(email, password) {
    this.enterEmail(email);
    this.enterPassword(password);
    this.clickLoginButton();
  }

  verifyInvalidEmail() {
    this.enterEmail('dggbrtg');
    cy.contains('Email should be the real one')
      .should('be.visible');
  }
}

export default new LoginPage();

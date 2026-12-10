    import LoginPage from '../../pages/LoginPage';
    describe('Bondar Academy - Login Page Tests', () => {
    beforeEach(() => {
      cy.visit('/');
      cy.clearCookies();
      cy.clearAllLocalStorage();
      cy.clearAllSessionStorage();
      LoginPage.visitLoginPage();
      cy.url().should('include', '/auth/login');
    });
it('TC-001 - Verify login page loads successfully', () => {
    LoginPage.verifyLoginPageLoaded();
  });
it('TC-002 - Verify email field validation for invalid email', () => {

  LoginPage.enterEmail('dggbrtg');
  LoginPage.getEmailField().blur();
  cy.get('nb-login').then(($login) => {
    cy.log('Validation message: ' + $login.text());
    console.log($login.text());
  });
});
  it('TC-003 - Verify that login fails for non-registered email and password', () => {
  LoginPage.login(
    'unregistered123@gmail.com',
    'Random@12345'
  );
  LoginPage.verifyLoginPageURL();
  cy.get('nb-login')
    .should('contain.text', 'Invalid email or password');
});
  it('TC-004 - Verify login using active email', () => {
    LoginPage.login(
      'testsneha714@gmail.com',
      'Pass@1234'
    );
    LoginPage.verifyDashboard();
  });
it('TC-005 - Verify successful login redirects to Dashboard page', () => {
  LoginPage.login(
    'testsneha714@gmail.com',
    'Pass@1234'
  );
  cy.url().should('include', '/pages/iot-dashboard');
  LoginPage.verifyDashboard();
});
})

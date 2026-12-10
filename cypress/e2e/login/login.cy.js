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
  it('TC-002 - Verify email and password fields are displayed', () => {
    LoginPage.verifyInputFieldsDisplayed();
  });
  it('TC-003 - Verify email field validation for invalid email', () => {

  LoginPage.enterEmail('dggbrtg');
  LoginPage.getEmailField().blur();
  cy.get('nb-login').then(($login) => {
    cy.log('Validation message: ' + $login.text());
    console.log($login.text());
  });
});
  it('TC-004 - Verify that login fails for non-registered email and password', () => {
  LoginPage.login(
    'unregistered123@gmail.com',
    'Random@12345'
  );
  LoginPage.verifyLoginPageURL();
  cy.get('nb-login')
    .should('contain.text', 'Invalid email or password');
});
  it('TC-005 - Verify login using active email', () => {
    LoginPage.login(
      'testsneha714@gmail.com',
      'Pass@1234'
    );
    LoginPage.verifyDashboard();
  });
  it('TC-006 - Verify login button functionality', () => {
  LoginPage.getLoginButton().should('be.visible');
  LoginPage.getLoginButton().should('be.disabled');
  LoginPage.enterEmail('sample@gmail.com');
  LoginPage.enterPassword('Test@12345');
  LoginPage.getLoginButton().should('be.enabled');
  LoginPage.clickLoginButton();
  LoginPage.verifyDashboard();
});
it('TC-007 - Verify successful login redirects to Dashboard page', () => {
  LoginPage.login(
    'testsneha714@gmail.com',
    'Pass@1234'
  );
  cy.url().should('include', '/pages/iot-dashboard');
  LoginPage.verifyDashboard();
});
it('TC-008 - Verify error message for password with fewer than 6 characters', () => {
  LoginPage.enterEmail('sample@gmail.com');
  LoginPage.enterPassword('Ab@12');

  LoginPage.getLoginButton().click();
  cy.get('body').should('contain.text', 'Password');
});
it('TC-009 - Verify error message when password has no capital letter', () => {
  LoginPage.enterEmail('sample@gmail.com');
  LoginPage.enterPassword('password@123');

  LoginPage.getLoginButton().click();
  cy.get('body').should('contain.text', 'Password');
});

it('TC-010 - DEBUG - Check login buttons', () => {
  cy.get('nb-login').find('button').each(($button, index) => {
    cy.log('Button ' + index + ': ' + $button.text());
    cy.log('Button type: ' + $button.attr('type'));
  });
});
});

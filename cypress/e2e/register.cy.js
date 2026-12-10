import RegisterPage from '../pages/RegisterPage';
describe('Bondar Academy - Registration Page Tests', () => {
  beforeEach(() => {
    cy.clearCookies();
    cy.clearAllLocalStorage();
    cy.clearAllSessionStorage();
    RegisterPage.visitRegisterPage();
    RegisterPage.verifyRegisterPageURL();
  });
  it('TC-001 - Verify successful registration with valid user data', () => {
    const uniqueEmail = `testuser_${Date.now()}@example.com`;
    RegisterPage.fillRegisterForm(
      'Jane Doe',
      uniqueEmail,
      'SecurePass123',
      'SecurePass123',
      true
    );
    RegisterPage.verifyRegisterButtonEnabled();
    RegisterPage.getRegisterButton().click();
    cy.url().should('not.include', '/auth/register');
  });
  it('TC-002 - Verify initial UI elements and disabled register button', () => {

    RegisterPage.getPageHeading().should('be.visible');

    RegisterPage.getFullNameInput().should('be.empty');
    RegisterPage.getEmailInput().should('be.empty');
    RegisterPage.getPasswordInput().should('be.empty');
    RegisterPage.getRepeatPasswordInput().should('be.empty');
    RegisterPage.getTermsCheckbox().should('not.be.checked');
    RegisterPage.verifyRegisterButtonDisabled();
  });
  it('TC-003 - Verify registration page URL is active', () => {

    RegisterPage.verifyRegisterPageURL();

  });
  it('TC-004 - Verify all registration input fields are displayed', () => {

    RegisterPage.verifyAllFieldsDisplayed();

    RegisterPage.getPageHeading().should('be.visible');

    RegisterPage.getRegisterButton().should('be.visible');

    RegisterPage.getTermsLink().should('be.visible');

  });
  it('TC-005 - Verify validation for full name below 4 characters', () => {

    RegisterPage.enterFullName('iji');

    RegisterPage.getFullNameInput().blur();

    RegisterPage.getFullNameError().should('be.visible');

  });
  it('TC-006 - Verify full name with minimum 4 characters', () => {

    RegisterPage.enterFullName('John');

    RegisterPage.getFullNameInput().blur();

    RegisterPage.getFullNameError().should('not.exist');

  });
  it('TC-007 - Verify full name with maximum 50 characters', () => {

    RegisterPage.enterFullName('A'.repeat(50));

    RegisterPage.getFullNameInput().blur();

    RegisterPage.getFullNameError().should('not.exist');

    RegisterPage.getFullNameInput()
      .invoke('val')
      .should('have.length', 50);

  });
  it('TC-008 - Verify full name does not exceed 50 characters', () => {

    RegisterPage.enterFullName('A'.repeat(51));

    RegisterPage.getFullNameInput()
      .invoke('val')
      .should('have.length.at.most', 50);

  });
 it('TC-009 - Verify email field validation for invalid email', () => {
 
   RegisterPage.enterEmail('dggbrtg');
 
   RegisterPage.getEmailInput().blur();
 
   cy.get('nb-register').then(($register) => {
     cy.log('Validation message: ' + $register.text());
     console.log($register.text());
   });
 
 });
  it('TC-010 - Verify valid email format is accepted', () => {

    RegisterPage.enterEmail('valid.user@example.com');

    RegisterPage.getEmailInput().blur();

    RegisterPage.getEmailError().should('not.exist');

  });
  it('TC-011 - Verify password validation below 4 characters', () => {

    RegisterPage.enterPassword('..');

    RegisterPage.getPasswordInput().blur();

    RegisterPage.getPasswordError().should('be.visible');

  });
  it('TC-012 - Verify password with minimum 4 characters', () => {

    RegisterPage.enterPassword('1234');

    RegisterPage.getPasswordInput().blur();

    RegisterPage.getPasswordError().should('not.exist');

  });
  it('TC-013 - Verify password with maximum 50 characters', () => {

    RegisterPage.enterPassword('P'.repeat(50));

    RegisterPage.getPasswordInput().blur();

    RegisterPage.getPasswordError().should('not.exist');

    RegisterPage.getPasswordInput()
      .invoke('val')
      .should('have.length', 50);

  });
  it('TC-014 - Verify password does not exceed 50 characters', () => {

    RegisterPage.enterPassword('P'.repeat(51));

    RegisterPage.getPasswordInput()
      .invoke('val')
      .should('have.length.at.most', 50);

  });
it('TC-015 - Verify registration is prevented when passwords do not match', () => {
  RegisterPage.fillRegisterForm(
    'John Doe',
    'john.doe@example.com',
    'Password123',
    'Different123',
    true
  );
  RegisterPage.getRepeatPasswordInput().focus().blur();
  RegisterPage.getRegisterButton().should('be.disabled');
});
  it('TC-016 - Verify registration form accepts matching passwords', () => {

    RegisterPage.fillRegisterForm(
      'John Doe',
      'john.doe@example.com',
      'SecurePass123',
      'SecurePass123',
      true
    );

    RegisterPage.getRegisterButton().should('be.enabled');

  });
  it('TC-017 - Verify register button remains disabled when terms are unchecked', () => {

    RegisterPage.fillRegisterForm(
      'John Doe',
      'john.doe@example.com',
      'SecurePass123',
      'SecurePass123',
      false
    );
    RegisterPage.getTermsCheckbox().should('not.be.checked');
    RegisterPage.getRegisterButton().should('be.disabled');

  });
  it('TC-018 - Verify register button is enabled with valid form details', () => {

    RegisterPage.fillRegisterForm(
      'John Doe',
      'john.doe@example.com',
      'SecurePass123',
      'SecurePass123',
      true
    );
    RegisterPage.getRegisterButton().should('be.enabled');

  });
  it('TC-019 - Verify duplicate email registration displays an error', () => {
    cy.intercept('POST', '**/dbconnections/signup', {
      statusCode: 400,
      body: {
        name: 'UserExistsError',
        code: 'user_exists',
        description: 'The user already exists.'
      }
    }).as('duplicateRegistration');

    RegisterPage.fillRegisterForm(
      'Existing User',
      'existing@example.com',
      'SecurePass123',
      'SecurePass123',
      true
    );

    RegisterPage.getRegisterButton().click();

    cy.wait('@duplicateRegistration');

    RegisterPage.getRegistrationAlert().should('be.visible');

    cy.get('body').should('contain.text', 'Registration failed');

  });
  it('TC-020 - Verify backend rejects weak password', () => {
    cy.intercept('POST', '**/dbconnections/signup').as('weakPasswordSignup');

    RegisterPage.fillRegisterForm(
      'John Doe',
      `weakuser_${Date.now()}@example.com`,
      'abcdefgh',
      'abcdefgh',
      true
    );
    RegisterPage.getRegisterButton().should('be.enabled');

    RegisterPage.getRegisterButton().click();

    cy.wait('@weakPasswordSignup').then((interception) => {

      expect(interception.response.statusCode).to.equal(400);

      expect(interception.response.body.code)
        .to.equal('invalid_password');

      expect(interception.response.body.message)
        .to.equal('Password is too weak');

    });
    RegisterPage.getRegistrationAlert().should('be.visible');

  });
  it('TC-021 - Verify error message when registration API fails', () => {

    cy.intercept('POST', '**/dbconnections/signup', {
      statusCode: 500,
      body: {
        name: 'InternalServerError',
        message: 'Registration failed'
      }
    }).as('registrationFailure');

    RegisterPage.fillRegisterForm(
      'John Doe',
      `erroruser_${Date.now()}@example.com`,
      'SecurePass123',
      'SecurePass123',
      true
    );
    RegisterPage.getRegisterButton().click();
    cy.wait('@registrationFailure');
    RegisterPage.getRegistrationAlert().should('be.visible');
  });
  it('TC-022 - Verify Terms and Conditions link is displayed', () => {

    RegisterPage.getTermsLink()
      .should('be.visible')
      .and('have.attr', 'href');

  });
  it('TC-023 - Verify password fields are masked', () => {
    RegisterPage.getPasswordInput()
      .should('have.attr', 'type', 'password');
    RegisterPage.getRepeatPasswordInput()
      .should('have.attr', 'type', 'password');
  });
});

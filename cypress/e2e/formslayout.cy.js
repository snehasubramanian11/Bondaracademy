import FormsLayoutsPage from '../pages/FormsLayoutsPage';
describe('Bondar Academy - Forms Layouts', () => {

  const formslayoutPage = new FormsLayoutsPage();

  beforeEach(() => {
    formslayoutPage.visitFormsLayouts();
  });

  it('TC-001 - Verify Forms Layouts page URL', () => {
    formslayoutPage.verifyPageURL();
  });

  it('TC-002 - Verify page is loaded successfully', () => {
    formslayoutPage.verifyPageLoaded();
  });
  it('TC-003 - Verify form cards are displayed', () => {
    formslayoutPage.verifyCardsDisplayed();
  });

  it('TC-004 - Verify input fields are displayed', () => {
    formslayoutPage.verifyInputFields();
  });

  it('TC-005 - Verify buttons are displayed', () => {
    formslayoutPage.verifyButtonsDisplayed();
  });
  it('TC-006 - Verify textarea elements', () => {
    formslayoutPage.getTextAreas().should('exist');
  });
  it('TC-007 - should successfully fill out and interact with the Inline form', () => {
    formslayoutPage.submitInlineForm('Sneha', 'sneha@example.com');
  });

  it('TC-008 - should fill out "Using the Grid" form and select radio buttons', () => {
    formslayoutPage.submitUsingTheGridForm('sneha.test@gmail.com', 'SecretPassword123');
  });

  it('TC-009 - should fill out the "Basic form" and toggle checkbox', () => {
    formslayoutPage.submitBasicForm('basic.user@test.com', 'Password@999');
  });


});

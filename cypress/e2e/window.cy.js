import WindowPage from '../pages/WindowPage';
describe('Modal & Overlays - Window', () => {
  beforeEach(() => {
    WindowPage.visitWindowPage();
    WindowPage.verifyWindowPageURL();
  });
  it('TC-001 - Verify Window page is accessible', () => {
    cy.get('body').should('be.visible');
    WindowPage.verifyWindowButtons();
  });
  it('TC-002 - Verify Open Window Form button', () => {
    WindowPage.clickOpenWindowForm();
  });
  it('TC-003 - Verify Open Window Without Backdrop button', () => {
    WindowPage.clickOpenWindowWithoutBackdrop();
  });
  it('TC-004 - Verify Shadow DOM Window', () => {
    WindowPage.clickOpenShadowWindow();
  });
  it('TC-005 - Verify Homepage opens in a new tab', () => {
    cy.window().then((win) => {
      cy.stub(win, 'open').as('newTab');
    });
    WindowPage.clickOpenHomepageInNewTab();
    cy.get('@newTab').should('have.been.called');
  });
});

import dialogPage from '../pages/DialogPage';
describe('Complete Dialog Page Automation Suite', () => {
  beforeEach(() => {
    dialogPage.visitDialog();
  });
  it('TC-001 - should open and dismiss Dialog With Component', () => {
    dialogPage.openDialog('OPEN DIALOG WITH COMPONENT');
    dialogPage.verifyDialogVisible();
    dialogPage.dismissDialog();
    dialogPage.verifyDialogClosed();
  });
  it('TC-002 - should open and close Dialog With Template', () => {
    dialogPage.openDialog('OPEN DIALOG WITH TEMPLATE');
    dialogPage.verifyDialogVisible();
    dialogPage.clickOk();
    dialogPage.verifyDialogClosed();
  });
  it('TC-003 - should open Dialog With Delay 3 Seconds', () => {
    dialogPage.openDialog('OPEN WITH DELAY 3 SECONDS');
    dialogPage.verifyDialogVisible(15000);
    dialogPage.clickOk();
    dialogPage.verifyDialogClosed();
  });
  it('TC-004 - should open Dialog With Delay 10 Seconds', () => {
    dialogPage.openDialog('OPEN WITH DELAY 10 SECONDS');
    dialogPage.verifyDialogVisible(20000);
    dialogPage.clickOk();
    dialogPage.verifyDialogClosed();
  });
  it('TC-005 - should close dialog using ESC key', () => {
    dialogPage.openIframeDialog('OPEN DIALOG WITH ESC CLOSE');
    dialogPage.verifyDialogVisible();
    cy.get('body').type('{esc}', { force: true });
    dialogPage.verifyDialogClosed();
  });
  it('TC-006 - should not close dialog using ESC key', () => {
    dialogPage.openIframeDialog('OPEN DIALOG WITHOUT ESC CLOSE');
    dialogPage.verifyDialogVisible();
    cy.get('body').type('{esc}', { force: true });
    dialogPage.verifyDialogVisible();
    cy.get('nb-dialog-container').then(($dialog) => {
      cy.log('IFRAME DIALOG HTML: ' + $dialog.html());
      console.log('IFRAME DIALOG HTML:', $dialog.html());
    });
  });
  it('TC-007 - should close dialog when clicking backdrop', () => {
    dialogPage.openDialog('OPEN DIALOG WITH BACKDROP CLICK');
    dialogPage.verifyDialogVisible();
    dialogPage.clickBackdrop();
    dialogPage.verifyDialogClosed();
  });
  it('TC-008 - should not close dialog when clicking backdrop', () => {
    dialogPage.openDialog('OPEN WITHOUT BACKDROP CLICK');
    dialogPage.verifyDialogVisible();
    dialogPage.clickBackdrop();
    dialogPage.verifyDialogVisible();
    cy.get('nb-dialog-container').then(($dialog) => {
      cy.log('BACKDROP DIALOG HTML: ' + $dialog.html());
      console.log('BACKDROP DIALOG HTML:', $dialog.html());
    });
  });
it('TC-009 - should enter name and submit in Random Dialog', () => {
  dialogPage.submitRandomDialogName('Sneha');
  cy.contains('h3', 'Names:')
    .should('be.visible');
  cy.get('nb-card-body.result-from-dialog ul li')
    .should('contain.text', 'Sneha');

});

});

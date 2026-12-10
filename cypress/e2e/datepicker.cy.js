import datepickerPage from '../pages/DatepickerPage';
describe('Bondar Academy - Datepicker Test Suite', () => {
  beforeEach(() => {
    datepickerPage.visitDatepicker();
    datepickerPage.verifyPageURL();
  });
  it('TC-001 - should select today’s date in Common Datepicker', () => {
    datepickerPage.selectCommonDatepicker(0);
  });
  it('TC-002 - should select a date 5 days from today', () => {
    datepickerPage.selectCommonDatepicker(5);
  });
  it('TC-003 - should change month and year in Common Datepicker', () => {
    datepickerPage.changeMonthAndYear('2027', 'Dec', '25');

    cy.contains('nb-card', 'Common Datepicker')
      .find('input')
      .should('have.value', 'Dec 25, 2027');
  });
  it('TC-004 - should not create a date range in Common Datepicker', () => {
    datepickerPage.selectCommonDate('10');

    cy.contains('nb-card', 'Common Datepicker')
      .find('input')
      .invoke('val')
      .should('not.include', ' - ')
      .and('not.be.empty');
  });
 it('TC-005 - should select a valid start and end date in Datepicker With Range', () => {

  cy.contains('nb-card', 'Datepicker With Range')
    .find('input')
    .click();

  cy.wait(1000);

  cy.get('body').then(($body) => {
    cy.log($body.html());
  });

});
 it('TC-006 - should select the same start and end date', () => {
  cy.contains('nb-card', 'Datepicker With Range')
    .find('input')
    .click();
  cy.get('body').then(($body) => {
    cy.log('Calendar opened. Checking available elements...');
    cy.log(
      'Calendar day cells: ' +
      $body.find('nb-calendar-day-cell').length
    );
  });
});
  it('TC-007 - should select dates at the exact min and max boundaries', () => {
    datepickerPage.selectMinMaxDatepicker(-5);
    datepickerPage.selectMinMaxDatepicker(5);
  });
  it('TC-008 - should disable dates outside the allowed date range', () => {
  cy.contains(
    'nb-card',
    'Datepicker With Disabled Min Max Values'
  )
    .find('input')
    .click();
  datepickerPage.verifyDateIsDisabledInMinMax(8);
  datepickerPage.verifyDateIsDisabledInMinMax(20);

});
  it('TC-009 - should display all three datepicker cards and placeholders', () => {

    cy.contains('nb-card', 'Common Datepicker')
      .find('input')
      .should('have.attr', 'placeholder', 'Form Picker');

    cy.contains('nb-card', 'Datepicker With Range')
      .find('input')
      .should('have.attr', 'placeholder', 'Range Picker');

    cy.contains('nb-card', 'Datepicker With Disabled Min Max Values')
      .find('input')
      .should('have.attr', 'placeholder', 'Min Max Picker');
  });
});

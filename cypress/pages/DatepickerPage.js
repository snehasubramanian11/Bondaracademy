class DatepickerPage {
  visitDatepicker() {
    cy.visit('/pages/forms/datepicker');
  }
  verifyPageURL() {
    cy.url().should('include', '/pages/forms/datepicker');
  }
  getDateString(daysFromToday) {
    const date = new Date();

    date.setDate(date.getDate() + daysFromToday);

    const day = date.getDate();
    const month = date.toLocaleString('en-US', {
      month: 'short'
    });
    const year = date.getFullYear();

    return {
      day,
      month,
      year,
      dateStr: `${month} ${day}, ${year}`
    };
  }
  selectDay(dayNumber) {
    cy.get('nb-calendar-day-cell')
      .not('.bounding-month')
      .contains(new RegExp(`^\\s*${dayNumber}\\s*$`))
      .click();
  }
  navigateToMonthYear(year, month) {
    cy.get('nb-calendar-view-mode').click();

    cy.get('nb-calendar-year-cell')
      .contains(new RegExp(`^\\s*${year}\\s*$`))
      .click();
    cy.get('nb-calendar-month-cell')
      .contains(month)
      .click();
  }
  selectCalendarDate(target) {
    const currentDate = new Date();

    const currentMonth = currentDate.toLocaleString('en-US', {
      month: 'short'
    });
    const currentYear = currentDate.getFullYear();
    if (
      target.month !== currentMonth ||
      target.year !== currentYear
    ) {
      this.navigateToMonthYear(target.year, target.month);
    }
    this.selectDay(target.day);
  }
  selectCommonDatepicker(daysFromToday) {
    const target = this.getDateString(daysFromToday);

    cy.contains('nb-card', 'Common Datepicker')
      .find('input')
      .click();

    this.selectCalendarDate(target);

    cy.contains('nb-card', 'Common Datepicker')
      .find('input')
      .should('have.value', target.dateStr);
  }
  selectCommonDate(dayNumber) {
    const today = new Date();

    const target = {
      day: Number(dayNumber),
      month: today.toLocaleString('en-US', {
        month: 'short'
      }),
      year: today.getFullYear()
    };

    cy.contains('nb-card', 'Common Datepicker')
      .find('input')
      .click();

    this.selectCalendarDate(target);
  }
  changeMonthAndYear(year, month, day) {
    const target = {
      year: Number(year),
      month,
      day: Number(day)
    };

    cy.contains('nb-card', 'Common Datepicker')
      .find('input')
      .click();

    this.selectCalendarDate(target);
  }
  
selectDatepickerRange(firstOffset, secondOffset) {

  const first = this.getDateString(firstOffset);
  const second = this.getDateString(secondOffset);

  const expectedRange =
    `${first.dateStr} - ${second.dateStr}`;

  cy.contains('nb-card', 'Datepicker With Range')
    .find('input')
    .click();

  this.selectDay(first.day);

  this.selectDay(second.day);

  cy.contains('nb-card', 'Datepicker With Range')
    .find('input')
    .should('have.value', expectedRange);
}
  selectMinMaxDatepicker(daysFromToday) {
    const target = this.getDateString(daysFromToday);

    cy.contains(
      'nb-card',
      'Datepicker With Disabled Min Max Values'
    )
      .find('input')
      .click();

    this.selectCalendarDate(target);

    cy.contains(
      'nb-card',
      'Datepicker With Disabled Min Max Values'
    )
      .find('input')
      .should('have.value', target.dateStr);
  }
  verifyDateIsDisabledInMinMax(dayNumber) {
  cy.get('nb-calendar-day-cell')
    .not('.bounding-month')
    .filter((index, element) => {
      return element.textContent.trim() === String(dayNumber);
    })
    .should('have.length', 1)
    .and('have.class', 'disabled');
}
  selectCalendarMonthForDisabledDate(target) {
    const currentDate = new Date();
    const currentMonth = currentDate.toLocaleString('en-US', {
      month: 'short'
    });
    const currentYear = currentDate.getFullYear();
    if (
      target.month !== currentMonth ||
      target.year !== currentYear
    ) {
      this.navigateToMonthYear(target.year, target.month);
    }
  }
}
export default new DatepickerPage();

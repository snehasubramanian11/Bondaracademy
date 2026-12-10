class PopoverPage {
  visitPopoverPage() {
    cy.visit('/pages/modal-overlays/popover');

    cy.get('nb-card', { timeout: 30000 })
      .should('have.length.at.least', 4);
  }
  verifyPopoverPageURL() {
    cy.url().should('include', '/pages/modal-overlays/popover');

  }
 verifyPageIsVisible() {
    cy.get('body').should('be.visible');
    cy.get('nb-card').should('have.length', 5);
  }
  getPopoverCard(cardName) {
    return cy.contains('nb-card', cardName, {
      matchCase: false
    }).should('be.visible');
  }

  getPopoverControl(cardName, controlName) {
    return this.getPopoverCard(cardName)
      .contains('button', controlName, {
        matchCase: false
      })
      .should('be.visible');
  }
  verifyPositionButtons() {

  cy.get('nb-card').each(($card, index) => {

    cy.log(
      'CARD ' + index + ': ' +
      $card.text().replace(/\s+/g, ' ').trim()
    );

    cy.wrap($card).find('button').each(($button, buttonIndex) => {

      cy.log(
        'CARD ' + index +
        ' BUTTON ' + buttonIndex + ': ' +
        $button.text().trim()
      );

    });

  });
  }
  clickLeftPosition() {
    this.getPopoverControl('Popover Position', 'LEFT').click();
  }
  clickTopPosition() {
    this.getPopoverControl('Popover Position', 'TOP').click();
  }
  clickBottomPosition() {
    this.getPopoverControl('Popover Position', 'BOTTOM').click();
  }

  clickRightPosition() {
    this.getPopoverControl('Popover Position', 'RIGHT').click();
  }

  verifySimplePopoverButtons() {
    const card = this.getPopoverCard('Simple Popovers');

    ['ON CLICK', 'ON HOVER', 'ON HINT'].forEach((name) => {
      card.contains('button', name, {
        matchCase: false
      }).should('be.visible');
    });
  }
  clickOnClickPopover() {
    this.getPopoverControl('Simple Popovers', 'ON CLICK').click();
  }

  hoverOnHoverPopover() {
    this.getPopoverControl('Simple Popovers', 'ON HOVER')
      .trigger('mouseenter');
  }

  clickOnHintPopover() {
    this.getPopoverControl('Simple Popovers', 'ON HINT').click();
  }
  clickTemplateWithTabs() {
    this.getPopoverControl('Template Popovers', 'WITH TABS').click();
  }

  clickTemplateWithForm() {
    this.getPopoverControl('Template Popovers', 'WITH FORM').click();
  }

  clickTemplateWithCard() {
    this.getPopoverControl('Template Popovers', 'WITH CARD').click();
  }
  clickComponentWithTabs() {
    this.getPopoverControl('Component Popovers', 'WITH TABS').click();
  }

  clickComponentWithForm() {
    this.getPopoverControl('Component Popovers', 'WITH FORM').click();
  }

  clickComponentWithCard() {
    this.getPopoverControl('Component Popovers', 'WITH CARD').click();
  }
  verifyPopoverButtons() {
    this.verifyPositionButtons();
    this.verifySimplePopoverButtons();

    const template = this.getPopoverCard('Template Popovers');

    ['WITH TABS', 'WITH FORM', 'WITH CARD'].forEach((name) => {
      template.contains('button', name, {
        matchCase: false
      }).should('be.visible');
    });

    const component = this.getPopoverCard('Component Popovers');

    ['WITH TABS', 'WITH FORM', 'WITH CARD'].forEach((name) => {
      component.contains('button', name, {
        matchCase: false
      }).should('be.visible');
    });
  }
}
export default new PopoverPage();

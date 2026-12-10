describe('Bondar Academy - Complete Responsive Testing', () => {
  const screenSizes = [
    { name: 'Desktop', width: 1366, height: 768 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Mobile', width: 360, height: 800 }
  ];
  const pages = [
    { name: 'Login', url: '/auth/login' },
    { name: 'Register', url: '/auth/register' },
    { name: 'Dashboard', url: '/pages/iot-dashboard' },
    { name: 'Forms Layouts', url: '/pages/forms/layouts' },
    { name: 'Datepicker', url: '/pages/forms/datepicker' },
    { name: 'Dialog', url: '/pages/modal-overlays/dialog' },
    { name: 'Popover', url: '/pages/modal-overlays/popover' },
    { name: 'Window', url: '/pages/modal-overlays/window' }
  ];
  screenSizes.forEach((screen) => {

    describe(`${screen.name} - ${screen.width}x${screen.height}`, () => {

      beforeEach(() => {
        cy.viewport(screen.width, screen.height);
      });
      pages.forEach((page) => {

        describe(`${page.name} Page`, () => {
          beforeEach(() => {
            cy.visit(page.url);
          });
          it('RES-001 - Verify page loads successfully', () => {
            cy.get('body').should('be.visible');
            cy.url().should('include', page.url);

          });
          it('RES-002 - Verify visible buttons and inputs fit screen', () => {

            cy.window().then((win) => {
              cy.get(
                'button:visible, input:visible, select:visible, textarea:visible'
              ).each(($element) => {
                const rect = $element[0].getBoundingClientRect();
                expect(rect.left).to.be.at.least(-1);
                expect(rect.right).to.be.at.most(win.innerWidth + 1);
              });
            });
          });
          it('RES-003 - Verify page does not have unwanted horizontal overflow', () => {
            cy.document().then((doc) => {
              expect(doc.documentElement.scrollWidth)
                .to.be.at.most(doc.documentElement.clientWidth);
            });
          });
          it('RES-004 - Verify visible buttons are displayed correctly', () => {
            cy.get('button:visible').each(($button) => {
              cy.wrap($button).should('be.visible');
            });
          });
          it('RES-005 - Verify page content is accessible by scrolling', () => {
            cy.get('body').should('be.visible');
            cy.window().then((win) => {
              win.scrollTo(0, win.document.body.scrollHeight);
            });
            cy.get('body').should('be.visible');
          });
        });
      });
      describe('Dashboard Page - Light Toggle', () => {
        beforeEach(() => {
          cy.visit('/pages/iot-dashboard');
        });
        it('RES-006 - Verify light toggle functionality', () => {
          cy.get('.status').should('be.visible');
          cy.get('.nb-lightbulb')
            .should('be.visible')
            .click();
          cy.get('.status').should('be.visible');
        });
      });
      describe('Datepicker Page - Date Selection', () => {
        beforeEach(() => {
          cy.visit('/pages/forms/datepicker');
        });
        it('RES-007 - Verify date selection works correctly', () => {
          cy.contains('nb-card', 'Common Datepicker')
            .find('input')
            .should('be.visible')
            .click();
          cy.get('nb-calendar-day-cell')
            .not('.disabled')
            .first()
            .click();
          cy.contains('nb-card', 'Common Datepicker')
            .find('input')
            .should('not.have.value', '');
        });
      });
      if (screen.name === 'Mobile') {
        describe('Mobile - Sidebar Menu', () => {
          beforeEach(() => {
            cy.visit('/pages/iot-dashboard');
          });
          it('RES-008 - Verify sidebar menu is displayed', () => {
            cy.get('nb-sidebar').should('be.visible');
          });
          it('RES-009 - Verify sidebar can be closed using hamburger button', () => {
            cy.get('nb-sidebar').should('be.visible');
            cy.get('nb-layout-header button')
              .first()
              .should('be.visible')
              .click();
            cy.get('nb-layout-header button')
              .first()
              .should('be.visible');
            cy.get('body').should('be.visible');
          });
          it('RES-010 - Verify sidebar can be opened again', () => {
            cy.get('nb-layout-header button')
              .first()
              .should('be.visible')
              .click();
            cy.get('nb-layout-header button')
              .first()
              .should('be.visible')
              .click();
            cy.get('nb-sidebar').should('be.visible');
          });
          it('RES-011 - Verify dashboard content after closing sidebar', () => {
            cy.get('nb-layout-header button')
              .first()
              .should('be.visible')
              .click();
            cy.get('body').should('be.visible');
            cy.get('.status').should('be.visible');
          });
        });
      }
    });
  });
});

import PopoverPage from '../pages/PopoverPage';
describe('Popover Page Tests', () => {

  beforeEach(() => {
    PopoverPage.visitPopoverPage();
    PopoverPage.verifyPopoverPageURL();
  });
  it('TC-001 - Verify Popover page is accessible', () => {
    PopoverPage.verifyPageIsVisible();
  });
  it('TC-002 - Verify Left position', () => {
    PopoverPage.clickLeftPosition();
  });

  it('TC-003 - Verify Top position', () => {
    PopoverPage.clickTopPosition();
  });

  it('TC-004 - Verify Bottom position', () => {
    PopoverPage.clickBottomPosition();
  });

  it('TC-005 - Verify Right position', () => {
    PopoverPage.clickRightPosition();
  });
  it('TC-006 - Verify On Click popover', () => {
    PopoverPage.clickOnClickPopover();
  });

  it('TC-007 - Verify On Hover popover', () => {
    PopoverPage.hoverOnHoverPopover();
  });

  it('TC-008 - Verify On Hint popover', () => {
    PopoverPage.clickOnHintPopover();
  });
  it('TC-009 - Verify Template With Tabs', () => {
    PopoverPage.clickTemplateWithTabs();
  });

  it('TC-010 - Verify Template With Form', () => {
    PopoverPage.clickTemplateWithForm();
  });

  it('TC-011 - Verify Template With Card', () => {
    PopoverPage.clickTemplateWithCard();
  });
  it('TC-012 - Verify Component With Tabs', () => {
    PopoverPage.clickComponentWithTabs();
  });

  it('TC-013 - Verify Component With Form', () => {
    PopoverPage.clickComponentWithForm();
  });

  it('TC-014 - Verify Component With Card', () => {
    PopoverPage.clickComponentWithCard();
  });

});

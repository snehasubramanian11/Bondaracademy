import DashboardPage from '../pages/DashboardPage';
describe('IoT Playground Dashboard', () => {
  const dashboard = new DashboardPage();
  beforeEach(() => {
    dashboard.visitDashboard();
  });
  it('TC-001 - Verify dashboard URL is active', () => {
    dashboard.verifyDashboardURL();
    dashboard.verifyDashboardHeading();
  });
  it('TC-002 - Verify all devices are displayed', () => {
    dashboard.verifyDevice('Light');
    dashboard.verifyDevice('Wireless Audio');
    dashboard.verifyDevice('Roller Shades');
    dashboard.verifyDevice('Coffee Maker');
  });
  it('TC-003 - Verify device status is displayed', () => {
    dashboard.verifyDeviceStatus('Light');
    dashboard.verifyDeviceStatus('Wireless Audio');
    dashboard.verifyDeviceStatus('Roller Shades');
    dashboard.verifyDeviceStatus('Coffee Maker');
  });
  it('TC-004 - Verify Temperature section', () => {
    dashboard.verifyTemperatureTab();
  });
  it('TC-005 - Verify Temperature tab selection', () => {
    dashboard.clickTemperatureTab();
    dashboard.verifyTemperatureTab();
  });
  it('TC-006 - Verify Humidity section', () => {
    dashboard.verifyHumidityTab();
  });
  it('TC-007 - Verify Humidity tab selection', () => {
    dashboard.clickHumidityTab();
    dashboard.verifyHumidityTab();
  });
  it('TC-008 - Verify Electricity Consumption section', () => {
    dashboard.verifyElectricityConsumption();
    dashboard.verifyConsumptionLabels();
  });
  it('TC-009 - Verify Theme dropdown is visible', () => {
    dashboard.verifyThemeDropdown();
  });
  it('TC-010 - Verify Theme dropdown opens when clicked', () => {
    dashboard.openThemeDropdown();
    dashboard.verifyThemeOptions();
  });
  it('TC-011 - Verify Security Cameras section', () => {
    dashboard.verifySecurityCameras();
  });
  it('TC-012 - Verify camera view buttons', () => {
    dashboard.clickSingleView();
    dashboard.clickGridView();
  });
  it('TC-013 - Verify GitHub icon is visible', () => {
    dashboard.verifySocialIcon('github');
  });

  it('TC-014 - Verify Facebook icon is visible', () => {
    dashboard.verifySocialIcon('facebook');
  });

  it('TC-015 - Verify Twitter icon is visible', () => {
    dashboard.verifySocialIcon('twitter');
  });

  it('TC-016 - Verify LinkedIn icon is visible', () => {
    dashboard.verifySocialIcon('linkedin');
  });
  it('TC-017 - Verify social media links have target blank', () => {
    ['github', 'facebook', 'twitter', 'linkedin']
      .forEach((platform) => {
        dashboard.verifySocialLinkTarget(platform);
      });
  });
  it('TC-018 - Verify social media links have valid URLs', () => {
    ['github', 'facebook', 'twitter', 'linkedin']
      .forEach((platform) => {
        dashboard.getSocialIcon(platform)
          .should('have.attr', 'href')
          .and('match', /^https?:\/\/.+/);
      });
  });
  it('TC-019 - Verify sidebar menus', () => {
    dashboard.verifySidebarMenu('IoT Dashboard');
    dashboard.verifySidebarMenu('Forms');
    dashboard.verifySidebarMenu('Modal & Overlays');
    dashboard.verifySidebarMenu('Extra Components');
    dashboard.verifySidebarMenu('Charts');
    dashboard.verifySidebarMenu('Tables & Data');
    dashboard.verifySidebarMenu('Auth');
  });
});

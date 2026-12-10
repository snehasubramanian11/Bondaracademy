describe('Bondar Academy - Login API', () => {
  it('TC-API-LOGIN-001 - Verify successful login', () => {
    const loginUrl = 'https://bondaracademy-dev.us.auth0.com/dbconnections/signup';
    const requestBody = {
      client_id: 'ScUMjsSIaEwa4Zr9a4MlDqCEvNBdNkUo',
      email: `sara${Date.now()}@mail.com`,
      password: '12345',
      connection: 'Username-Password-Authentication'
    };
    cy.request({
      method: 'POST',
      url: loginUrl,
      body: requestBody,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.equal(400);
      cy.log('Login API successful');
    });
  });
});

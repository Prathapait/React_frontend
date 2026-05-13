describe('Login Test', () => {

  it('Admin Login Success', () => {

    cy.visit(
      'http://localhost:5173',
    );

    cy.get(
      'input[name="username"]',
    ).type('Yogesh123');

    cy.get(
      'input[name="password"]',
    ).type('yogesh123');

    cy.get(
      'button[type="submit"]',
    ).click();

    cy.wait(2000);

    cy.url().should(
      'include',
      '/products',
    );

  });

});
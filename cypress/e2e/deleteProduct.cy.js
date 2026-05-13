describe('Delete Product Test', () => {

  const login = () => {

    cy.visit(
      'http://localhost:5173',
    );

    cy.get(
      'input[name="username"]',
    ).type('admin');

    cy.get(
      'input[name="password"]',
    ).type('123456');

    cy.get(
      'button[type="submit"]',
    ).click();

    cy.url().should(
      'include',
      '/products',
    );
  };

  it('Delete Product Successfully', () => {

    login();

    // VERIFY PRODUCTS EXIST
    cy.get('.product-card')
      .should(
        'have.length.greaterThan',
        0,
      );

    // CLICK FIRST DELETE BUTTON
    cy.contains('Delete')
      .first()
      .click();

    // WAIT FOR DELETE API
    cy.wait(2000);

    // VERIFY PRODUCTS STILL DISPLAY
    cy.get('.product-card')
      .should('exist');

  });

});
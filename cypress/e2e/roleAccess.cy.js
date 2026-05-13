describe('Role Access Test', () => {

  it('Normal User Cannot See Admin Buttons', () => {

    // OPEN LOGIN
    cy.visit(
      'http://localhost:5173',
    );

    // LOGIN AS NORMAL USER
    cy.get(
      'input[name="username"]',
    ).type('Yogesh123');

    cy.get(
      'input[name="password"]',
    ).type('yogesh123');

    cy.get(
      'button[type="submit"]',
    ).click();

    // VERIFY PRODUCT PAGE
    cy.url().should(
      'include',
      '/products',
    );

    // VERIFY ADD BUTTON NOT EXISTS
    cy.contains(
      'Add Product',
    ).should('not.exist');

    // VERIFY EDIT BUTTON NOT EXISTS
    cy.contains(
      'Edit',
    ).should('not.exist');

    // VERIFY DELETE BUTTON NOT EXISTS
    cy.contains(
      'Delete',
    ).should('not.exist');

  });

});
describe('Protected Route Test', () => {

  it('Should Redirect To Login Without Token', () => {

    // CLEAR STORAGE
    cy.clearLocalStorage();

    // ACCESS PRODUCTS DIRECTLY
    cy.visit(
      'http://localhost:5173/products',
    );

    // VERIFY REDIRECTED TO LOGIN
    cy.url().should(
      'eq',
      'http://localhost:5173/',
    );

  });

});
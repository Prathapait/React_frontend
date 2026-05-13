describe('Edit Product Test', () => {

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

  it('Edit Product Successfully', () => {

    login();

    // CLICK FIRST EDIT BUTTON
    cy.contains('Edit')
      .first()
      .click();

    // VERIFY EDIT PAGE
    cy.url().should(
      'include',
      '/edit-product',
    );

    // CLEAR PRODUCT NAME
    cy.get(
      'input[name="productName"]',
    )
      .clear()
      .type('Samsung S24');

    // CLEAR PRODUCT PRICE
    cy.get(
      'input[name="productPrice"]',
    )
      .clear()
      .type('95000');

      cy.get(
      'input[type="file"]',
    ).selectFile(
      'cypress/fixtures/samsung.png',
    );

    // SUBMIT UPDATE
    cy.get(
      'button[type="submit"]',
    ).click();

    // VERIFY REDIRECT
    cy.url().should(
      'include',
      '/products',
    );

    // VERIFY UPDATED PRODUCT
    cy.contains(
      'Samsung S24',
    ).should('exist');

  });

});
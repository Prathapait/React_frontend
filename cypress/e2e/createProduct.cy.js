describe('Create Product Test', () => {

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

  it('Create Product Successfully', () => {

    login();

    // GO TO CREATE PAGE
    cy.contains(
      'Add Product',
    ).click();

    // VERIFY PAGE
    cy.url().should(
      'include',
      '/create-product',
    );

    // ENTER PRODUCT NAME
    cy.get(
      'input[name="productName"]',
    ).type('iPhone 15');

    // ENTER PRODUCT PRICE
    cy.get(
      'input[name="productPrice"]',
    ).type('80000');

    // UPLOAD IMAGE
    cy.get(
      'input[type="file"]',
    ).selectFile(
      'cypress/fixtures/test-image.png',
    );

    // SUBMIT
    cy.get(
      'button[type="submit"]',
    ).click();

    // VERIFY PRODUCT PAGE
    cy.url().should(
      'include',
      '/products',
    );

  });

});
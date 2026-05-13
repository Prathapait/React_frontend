describe('Product Tests', () => {

  // ================= LOGIN HELPER =================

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

    // VERIFY LOGIN
    cy.url().should(
      'include',
      '/products',
    );
  };

  // ================= DISPLAY PRODUCT LIST =================

  it('Display Product List', () => {

    login();

    // VERIFY NAVBAR EXISTS
    cy.contains(
      'Flipkart Clone',
    ).should('exist');

    // VERIFY PRODUCTS EXIST
    cy.get('.product-card')
      .should(
        'have.length.greaterThan',
        0,
      );
  });

  // ================= SEARCH PRODUCT =================

  it('Search Product', () => {

    login();

    // SEARCH INPUT
    cy.get(
      '.search-bar input',
    )
      .clear()
      .type('Oppo');

    // VERIFY RESULT
    cy.contains('Oppo')
      .should('exist');
  });

  // ================= SORT LOW TO HIGH =================

  it('Sort Products Low To High', () => {

    login();

    // OPEN SORT DROPDOWN
    cy.get(
      '.MuiSelect-select',
    ).click();

    // SELECT OPTION
    cy.contains(
      'Price Low To High',
    ).click();

    // VERIFY PRODUCTS EXIST
    cy.get('.product-card')
      .should(
        'have.length.greaterThan',
        0,
      );
  });

  // ================= SORT HIGH TO LOW =================

  it('Sort Products High To Low', () => {

    login();

    // OPEN SORT DROPDOWN
    cy.get(
      '.MuiSelect-select',
    ).click();

    // SELECT OPTION
    cy.contains(
      'Price High To Low',
    ).click();

    // VERIFY PRODUCTS EXIST
    cy.get('.product-card')
      .should(
        'have.length.greaterThan',
        0,
      );
  });

});
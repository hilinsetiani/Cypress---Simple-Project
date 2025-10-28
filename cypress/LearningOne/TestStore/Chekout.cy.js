describe('Login', () => {

   beforeEach(() => { 
    cy.intercept('GET', '**failedChecks=webdriverCheck**', { //dipakai untuk memblokir request tracking/anti-bot yang menyebabkan error 404
  statusCode: 200,
  body: ''
});
     cy.visit('https://automationteststore.com/',{ timeout: 20000}); // Visit URL 
  }); 

  it('Success', () => { // Chekout With Login 
    cy.get('#categorymenu').contains('Makeup').click({delay:2000});
    cy.contains('Tropiques Minerale Loose Bronzer').click();
    cy.contains('Add to Cart').click();
    cy.contains('Checkout').click({force: true});
    cy.get('#loginFrm_loginname').type('hilinsetiani',{ delay: 200 });
    cy.get('#loginFrm_password').type('@Bandung123',{ delay: 200 });
    cy.contains('button', 'Login').click();
    cy.get('#checkout_btn').click();
    cy.contains('Continue').click();
  });
});



describe('Login', () => {

   beforeEach(() => { 
    cy.intercept('GET', '**failedChecks=webdriverCheck**', { //dipakai untuk memblokir request tracking/anti-bot yang menyebabkan error 404
  statusCode: 200,
  body: ''
});
     cy.visit('https://automationteststore.com/',{ timeout: 20000}); // Visit URL 
  }); 

  it('Success', () => {
    cy.contains('Login or register').click({delay:200}); 
    cy.contains('Continue').click();
    cy.get('#AccountFrm_firstname').type('Hilin',{ delay: 200 });
    cy.get('#AccountFrm_lastname').type('Setiani',{ delay: 200 });
    cy.get('#AccountFrm_email').type('setianihilindt@gmail.com',{ delay: 200 });
    cy.get('#AccountFrm_telephone').type('088222278876',{ delay: 200 });
    cy.get('#AccountFrm_company').type('RGB',{ delay: 200 });
    cy.get('#AccountFrm_address_1').type('Rancamanyar',{ delay: 200 });
    cy.get('#AccountFrm_city').type('Bandung',{ delay: 200 });
    cy.get('#AccountFrm_zone_id').select('Durham', { force: true },).should('have.value', '3539',{delay : 300 });
    cy.get('#AccountFrm_postcode').type('0262238428',{ delay: 200 });
    cy.get('#AccountFrm_country_id').select('United Kingdom', {delay : 300 });
    cy.get('#AccountFrm_loginname').type('hilinsetiani',{ delay: 200 });
    cy.get('#AccountFrm_password').type('@Bandung123',{ delay: 200 });
    cy.get('#AccountFrm_confirm').type('@Bandung123',{ delay: 200 });
    cy.get('#AccountFrm_agree').check();
    cy.contains('Continue').click();
  });
});



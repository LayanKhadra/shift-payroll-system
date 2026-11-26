
describe('Employee Availability', () => {

    beforeEach(() => {
        // Watch the employee API request
        cy.intercept('GET', '**/employees').as('getEmployees')

        // Open the availability page
        cy.visit('http://localhost:5173/availability')

        // Wait for employee data from the backend
        cy.wait('@getEmployees')
            .its('response.statusCode')
            .should('eq', 200)

        // Wait until Sarah appears in the dropdown
        cy.get('select')
            .first()
            .should('contain.text', 'Sarah Okonkwo')
    })

    it('loads and selects an employee', () => {
        cy.contains('My availability').should('be.visible')

        cy.get('select')
            .first()
            .select('Sarah Okonkwo')
            .should('contain.text', 'Sarah Okonkwo')

        cy.get('select')
            .first()
            .find('option:selected')
            .should('have.text', 'Sarah Okonkwo')
    })

    it('saves valid employee availability', () => {
        // Select Sarah
        cy.get('select')
            .first()
            .select('Sarah Okonkwo')

        // Select Monday
        cy.get('select')
            .eq(1)
            .select('Monday')

        // Enter working hours
        cy.get('input[type="time"]')
            .first()
            .clear()
            .type('09:00')

        cy.get('input[type="time"]')
            .eq(1)
            .clear()
            .type('17:00')

        // Watch the save request
        cy.intercept('POST', '**/availability').as('saveAvailability')

        // Save
        cy.contains('button', 'Save availability')
            .should('be.enabled')
            .click()

        // Verify backend response
        cy.wait('@saveAvailability')
            .its('response.statusCode')
            .should('eq', 201)

        // Verify success message
        cy.contains('Availability saved')
            .should('be.visible')
    })

})

import { styleText } from "util";

describe('To-do-list', () => {
    
beforeEach(() => {
    cy.visit("https://todomvc.com/examples/react/dist/")
});

it('Entrada de tarefa', () => {
    cy.get('[data-testid="text-input"]').type('Estudar cypress {enter}')

    cy.get('[data-testid="todo-item-label"]').should('have.text',"Estudar cypress")
    cy.get('[data-testid="todo-item-toggle"]').click()
    cy.get('[data-testid="todo-item-toggle"]').should('have.css', 'text-decoration')

    cy.get('.clear-completed').click()
    cy.get('[data-testid="todo-item-label"]').should('have.length', 0)

});

});
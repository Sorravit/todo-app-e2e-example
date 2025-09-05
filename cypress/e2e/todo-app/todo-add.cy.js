describe('Adding a new todo task', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
  })
  it('Creating new todo', () => {
    cy.get('input').should('exist');
    cy.get('input').type('eat pizza');
    cy.getByTestID('addTodoBtn').click()
    cy.get('.todo-row').should('contain.text', 'eat pizza');
  })
})

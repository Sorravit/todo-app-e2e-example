describe('Todo App - Editing features', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
    cy.window().then((win) => win.localStorage.clear())
    cy.reload()
    
    // add a test todo
    cy.getByTestID('newTodoInput').type('editable todo{enter}')
  })

  it('edits via double-click and saves with Enter', () => {
    // ensure todo exists first
    cy.contains('[data-test^="todoTitle-"]', 'editable todo').should('be.visible')
    cy.get('[data-test^="todoTitle-"]').dblclick()
    cy.get('[data-test^="todoEditInput-"]').should('be.visible').clear().type('updated via double click{enter}')
    cy.contains('[data-test^="todoTitle-"]', 'updated via double click').should('be.visible')
  })

  it('edits via Edit button and saves with Save button', () => {
    // ensure todo exists first
    cy.contains('[data-test^="todoTitle-"]', 'editable todo').should('be.visible')
    cy.get('[data-test^="todoEditBtn-"]').click()
    cy.get('[data-test^="todoEditInput-"]').should('be.visible').clear().type('updated via buttons')
    cy.get('[data-test^="todoSaveBtn-"]').click()
    cy.contains('[data-test^="todoTitle-"]', 'updated via buttons').should('be.visible')
  })

  it('cancels edit with Escape key', () => {
    cy.get('[data-test^="todoTitle-"]').dblclick()
    cy.get('[data-test^="todoEditInput-"]').should('be.visible').clear().type('should not save{esc}')
    cy.get('[data-test^="todoTitle-"]').should('contain.text', 'editable todo')
    cy.get('[data-test^="todoTitle-"]').should('not.contain.text', 'should not save')
  })

  it('deletes todo when edit field is cleared and saved', () => {
    cy.get('[data-test^="todoTitle-"]').dblclick()
    cy.get('[data-test^="todoEditInput-"]').should('be.visible').clear().type('{enter}')
    cy.getByTestID('emptyState').should('exist')
  })
})
describe('Todo App - CRUD flows', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
    // start from a clean state for determinism
    cy.window().then((win) => win.localStorage.clear())
    cy.reload()
  })

  it('adds items via button and Enter, shows items left', () => {
    cy.getByTestID('newTodoInput').type('eat pizza')
    cy.getByTestID('addTodoBtn').click()
    cy.getByTestID('itemsLeft').should('contain.text', '1')
    cy.getByTestID('todoList').should('contain.text', 'eat pizza')

    cy.getByTestID('newTodoInput').type('drink soda{enter}')
    cy.getByTestID('itemsLeft').should('contain.text', '2')
    cy.getByTestID('todoList').should('contain.text', 'drink soda')
  })

  it('edits an item and saves', () => {
    // add
    cy.getByTestID('newTodoInput').type('old title{enter}')
    // wait for todo to appear, then edit
    cy.contains('[data-test^="todoTitle-"]', 'old title').should('be.visible')
    // open edit via Edit button
    cy.get('[data-test^="todoEditBtn-"]').click()
    // wait for edit input to appear and edit
    cy.get('[data-test^="todoEditInput-"]').should('be.visible').clear().type('new title')
    cy.get('[data-test^="todoSaveBtn-"]').click()
    // assert updated - wait for editing to finish
    cy.contains('[data-test^="todoTitle-"]', 'new title').should('be.visible')
  })

  it('deletes an item', () => {
    cy.getByTestID('newTodoInput').type('to be deleted{enter}')
    cy.get('[data-test^="todoDeleteBtn-"]').click()
    cy.getByTestID('emptyState').should('exist')
  })
})

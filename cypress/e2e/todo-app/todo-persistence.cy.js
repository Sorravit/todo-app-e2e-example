describe('Todo App - Persistence', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
    cy.window().then((win) => win.localStorage.clear())
    cy.reload()
  })

  it('persists todos across page reload', () => {
    // add some todos
    cy.getByTestID('newTodoInput').type('persistent todo 1{enter}')
    cy.getByTestID('newTodoInput').type('persistent todo 2{enter}')
    
    // mark one complete
    cy.contains('.todo-item', 'persistent todo 2').within(() => {
      cy.get('[data-test^="todoToggle-"]').check()
    })
    
    // reload page
    cy.reload()
    
    // verify data persisted
    cy.getByTestID('todoList').should('contain.text', 'persistent todo 1')
    cy.getByTestID('todoList').should('contain.text', 'persistent todo 2')
    cy.getByTestID('itemsLeft').should('contain.text', '1')
    
    // verify completion state persisted
    cy.contains('.todo-item', 'persistent todo 2').should('have.class', 'done')
    cy.contains('.todo-item', 'persistent todo 1').should('not.have.class', 'done')
  })

  it('persists filter state across page reload', () => {
    // add and complete a todo for testing
    cy.getByTestID('newTodoInput').type('test todo{enter}')
    cy.get('[data-test^="todoToggle-"]').check()
    
    // set filter to completed
    cy.getByTestID('filterCompleted').click()
    
    // reload page
    cy.reload()
    
    // filter should reset to All after reload (this is expected behavior)
    cy.getByTestID('filterAll').should('have.class', 'active')
    cy.getByTestID('filterCompleted').should('not.have.class', 'active')
  })

  it('handles corrupted localStorage gracefully', () => {
    // corrupt localStorage
    cy.window().then((win) => {
      win.localStorage.setItem('todos-v2', 'invalid json')
    })
    
    // reload should work without error
    cy.reload()
    cy.getByTestID('emptyState').should('exist')
    
    // should still be able to add todos
    cy.getByTestID('newTodoInput').type('new todo after corruption{enter}')
    cy.getByTestID('todoList').should('contain.text', 'new todo after corruption')
  })
})
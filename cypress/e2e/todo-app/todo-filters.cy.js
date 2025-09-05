describe('Todo App - Filtering', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173')
    cy.window().then((win) => win.localStorage.clear())
    cy.reload()
    
    // setup: create 2 todos, mark 1 complete
    cy.getByTestID('newTodoInput').type('active todo{enter}')
    cy.getByTestID('newTodoInput').type('todo to complete{enter}')
    cy.contains('.todo-item', 'todo to complete').within(() => {
      cy.get('[data-test^="todoToggle-"]').check()
    })
  })

  it('filters by All', () => {
    cy.getByTestID('filterAll').click()
    cy.getByTestID('todoList').should('contain.text', 'active todo')
    cy.getByTestID('todoList').should('contain.text', 'todo to complete')
  })

  it('filters by Active', () => {
    cy.getByTestID('filterActive').click()
    cy.getByTestID('todoList').should('contain.text', 'active todo')
    cy.getByTestID('todoList').should('not.contain.text', 'todo to complete')
  })

  it('filters by Completed', () => {
    cy.getByTestID('filterCompleted').click()
    cy.getByTestID('todoList').should('not.contain.text', 'active todo')
    cy.getByTestID('todoList').should('contain.text', 'todo to complete')
  })

  it('clears completed todos', () => {
    cy.getByTestID('clearCompletedBtn').click()
    cy.getByTestID('todoList').should('contain.text', 'active todo')
    cy.getByTestID('todoList').should('not.contain.text', 'todo to complete')
  })

  it('shows active filter in UI', () => {
    cy.getByTestID('filterActive').click()
    cy.getByTestID('filterActive').should('have.class', 'active')
    cy.getByTestID('filterAll').should('not.have.class', 'active')
  })
})
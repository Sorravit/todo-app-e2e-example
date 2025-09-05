<script setup>
import { ref, watch, computed, nextTick } from 'vue'

// Load from localStorage
const STORAGE_KEY = 'todos-v2'
const stored = localStorage.getItem(STORAGE_KEY)
let initial = []
try { initial = stored ? JSON.parse(stored) : [] } catch (e) { initial = [] }
const todos = ref(initial)

// Persist to localStorage
watch(todos, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
}, { deep: true })

const newTodo = ref('')
const filter = ref('all') // all | active | completed

// editing state
const editingId = ref(null)
const editingText = ref('')

function addTodo() {
  const title = newTodo.value.trim()
  if (!title) return
  todos.value.push({ id: Date.now(), title, completed: false })
  newTodo.value = ''
}

function toggleTodo(id) {
  const t = todos.value.find(t => t.id === id)
  if (t) t.completed = !t.completed
}

function deleteTodo(id) {
  todos.value = todos.value.filter(t => t.id !== id)
  if (editingId.value === id) cancelEdit()
}

function clearCompleted() {
  todos.value = todos.value.filter(t => !t.completed)
  if (editingId.value && !todos.value.find(t => t.id === editingId.value)) {
    cancelEdit()
  }
}

const remainingCount = computed(() => todos.value.filter(t => !t.completed).length)

const filteredTodos = computed(() => {
  switch (filter.value) {
    case 'active':
      return todos.value.filter(t => !t.completed)
    case 'completed':
      return todos.value.filter(t => t.completed)
    default:
      return todos.value
  }
})

function onEnter(e) {
  if (e.key === 'Enter') addTodo()
}

function startEdit(t) {
  editingId.value = t.id
  editingText.value = t.title
  nextTick(() => {
    const editInput = document.querySelector(`[data-test="todoEditInput-${t.id}"]`)
    if (editInput && typeof editInput.focus === 'function') {
      editInput.focus()
      if (typeof editInput.select === 'function') {
        editInput.select()
      }
    }
  })
}
function saveEdit(t) {
  const title = editingText.value.trim()
  if (!title) {
    // if cleared entirely, delete the todo (common UX in todo apps)
    deleteTodo(t.id)
    return
  }
  const item = todos.value.find(x => x.id === t.id)
  if (item) item.title = title
  cancelEdit()
}
function cancelEdit() {
  editingId.value = null
  editingText.value = ''
}
</script>

<template>
  <section class="todo-app">
    <h1>To‑Do</h1>
    <div class="add">
      <input
        aria-label="New todo"
        placeholder="What needs to be done?"
        v-model="newTodo"
        @keyup="onEnter"
        data-test="newTodoInput"
      />
      <button class="btn btn-primary" @click="addTodo" :disabled="!newTodo.trim()" data-test="addTodoBtn">
        + Add
      </button>
    </div>

    <div v-if="todos.length" class="toolbar" data-test="toolbar">
      <span class="items-left" data-test="itemsLeft">
        <strong>{{ remainingCount }}</strong> {{ remainingCount === 1 ? 'item' : 'items' }} left
      </span>
      <div class="filters" role="group" aria-label="Filter todos" data-test="filters">
        <button :class="['btn','btn-chip', { active: filter==='all' }]" @click="filter='all'" data-test="filterAll">All</button>
        <button :class="['btn','btn-chip', { active: filter==='active' }]" @click="filter='active'" data-test="filterActive">Active</button>
        <button :class="['btn','btn-chip', { active: filter==='completed' }]" @click="filter='completed'" data-test="filterCompleted">Completed</button>
      </div>
      <button class="btn btn-ghost" @click="clearCompleted" :disabled="todos.every(t=>!t.completed)" data-test="clearCompletedBtn">Clear completed</button>
    </div>

    <ul class="list" v-if="filteredTodos.length" data-test="todoList">
      <li v-for="t in filteredTodos" :key="t.id" :class="{ done: t.completed }" class="todo-item" :data-test="`todoItem-${t.id}`">
        <label class="todo-row">
          <input type="checkbox" :checked="t.completed" @change="toggleTodo(t.id)" :data-test="`todoToggle-${t.id}`" />

          <template v-if="editingId === t.id">
            <input
              v-model="editingText"
              class="edit-input"
              @keyup.enter="saveEdit(t)"
              @keyup.esc="cancelEdit()"
              :data-test="`todoEditInput-${t.id}`"
            />
          </template>
          <template v-else>
            <span class="title" @dblclick="startEdit(t)" :data-test="`todoTitle-${t.id}`">{{ t.title }}</span>
          </template>
        </label>
        <div class="row-actions">
          <button v-if="editingId !== t.id" class="btn btn-ghost" @click="startEdit(t)" aria-label="Edit" :data-test="`todoEditBtn-${t.id}`">Edit</button>
          <button v-else class="btn btn-primary" @click="saveEdit(t)" :data-test="`todoSaveBtn-${t.id}`">Save</button>
          <button class="btn btn-danger" @click="deleteTodo(t.id)" aria-label="Delete" :data-test="`todoDeleteBtn-${t.id}`">Delete</button>
        </div>
      </li>
    </ul>

    <p v-else class="empty" data-test="emptyState">No todos to show.</p>
  </section>
</template>

<style scoped>
.todo-app {
  width: min(720px, 100%);
  margin: 4vh auto 0;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid var(--color-border);
  background: linear-gradient(180deg, var(--color-background) 0%, var(--color-background-soft) 100%);
  box-shadow: 0 10px 30px rgba(0,0,0,.04), 0 2px 8px rgba(0,0,0,.04);
}

h1 {
  text-align: center;
  margin-bottom: 1.25rem;
  letter-spacing: .2px;
}

.add {
  display: flex;
  gap: .5rem;
}

.add input {
  flex: 1;
  padding: .9rem 1.1rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-background-soft);
  color: var(--color-text);
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
}
.add input:focus {
  border-color: #22c55e88;
  box-shadow: 0 0 0 4px #22c55e22;
  background: var(--color-background);
}

.btn { 
  padding: .7rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-background-mute);
  color: var(--color-text);
  cursor: pointer;
  transition: transform .06s ease, box-shadow .2s ease, background .2s ease;
}
.btn:active { transform: translateY(1px); }
.btn:hover { box-shadow: 0 6px 16px rgba(0,0,0,.06); }
.btn:disabled { opacity: .5; cursor: not-allowed; box-shadow: none; }
.btn-primary { background: linear-gradient(135deg, #22c55e33, #06b6d433); border-color: #22c55e88; }
.btn-danger { background: linear-gradient(135deg, #ef444433, #f9731633); border-color: #ef444488; }
.btn-ghost { background: transparent; border-color: transparent; }
.btn-chip { background: var(--color-background-soft); position: relative; }
/* Use inner ring instead of outline to avoid overlap look */
.btn-chip.active { background: var(--color-background); border-color: #22c55e88; box-shadow: inset 0 0 0 2px #22c55e99; }

/* Reduce hover shadow on chips to avoid merging shadows */
.btn.btn-chip:hover { box-shadow: 0 2px 8px rgba(0,0,0,.05); }

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: .75rem;
  margin: 1rem 0;
  flex-wrap: wrap;
}
.items-left { opacity: .9; font-size: .95rem; }

/* Add spacing inside filters group */
.filters { display: inline-flex; gap: .5rem; flex-wrap: wrap; }

/* Accessible non-overlapping focus ring */
.btn:focus-visible { outline: none; box-shadow: 0 0 0 3px #22c55e33, 0 0 0 5px #22c55e22; }
.btn-chip:focus-visible { box-shadow: 0 0 0 2px #22c55e22, inset 0 0 0 2px #22c55e99; }

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: .9rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: linear-gradient(180deg, var(--color-background) 0%, var(--color-background-soft) 100%);
  margin-bottom: .7rem;
  transition: box-shadow .2s ease, transform .06s ease, border-color .2s ease;
}
.list li:hover { box-shadow: 0 8px 20px rgba(0,0,0,.06); }
.list li:active { transform: translateY(1px); }
.todo-row { display: flex; align-items: center; gap: .75rem; flex: 1; }

.list li.done .title { text-decoration: line-through; opacity: .7; }

.edit-input { flex: 1; padding: .5rem .6rem; border: 1px solid var(--color-border); border-radius: 8px; background: var(--color-background); color: var(--color-text); }

.row-actions { display: inline-flex; gap: .4rem; }

.empty { text-align: center; opacity: .8; margin-top: 2rem; }
</style>

# Todo App

A simple to‑do application built with Vue 3 and Vite.

Features:
- Add new todos
- Edit todos (double‑click a title, press Enter to save, Esc to cancel; empty title deletes) 
- Toggle complete/incomplete
- Delete todos
- Filter: All, Active, Completed
- Clear completed
- Persist todos to localStorage

## Usage
- Add: Type in the input and click “+ Add” or press Enter.
- Edit: Double‑click a todo title or click Edit. While editing, press Enter or blur to save, Esc to cancel. Leaving it empty will delete that item.
- Toggle: Click the checkbox to mark complete/incomplete.
- Filter: Use the All / Active / Completed chips in the toolbar.
- Clear completed: Click “Clear completed” to remove all completed items.
- Persistence: The app stores your todos locally in your browser. Clearing browser storage will reset the list.

## Project Setup

```sh
npm install
```

### Run the app in development

```sh
npm run dev
```
Then open the printed local URL (usually http://localhost:5173) in your browser.

### Build for production

```sh
npm run build
```

### Notes
- App entry is index.html which mounts Vue at #app and loads src/main.js.
- Main UI lives in src/components/TodoApp.vue and is mounted by src/App.vue.
- Local storage key: `todos-v2`. If you were using a previous version, items won’t migrate automatically; you can re-enter them or change the key in `TodoApp.vue`.

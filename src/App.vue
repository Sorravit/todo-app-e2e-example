<script setup>
import TodoApp from './components/TodoApp.vue'
</script>

<template>
  <main style="grid-column: 1 / -1; width: 100%">
    <TodoApp />
  </main>
</template>

<style scoped>
/***** minimal reset of the starter grid *****/
:host, main { width: 100%; }
</style>

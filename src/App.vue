<template>
  <div class="min-h-screen">
    <nav class="bg-blue-600 text-white p-4">
      <div class="max-w-4xl mx-auto flex justify-between items-center">
        <h1 class="font-bold text-lg">Vue Todo App</h1>
        <router-link to="/todo" class="underline">Todos</router-link>
      </div>
    </nav>
    <main class="p-6 max-w-4xl mx-auto">
      <router-view />
    </main>
  </div>
</template>

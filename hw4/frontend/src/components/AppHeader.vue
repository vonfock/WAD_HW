<template>
  <header class="app-header">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/contact">Contacts</router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'AppHeader'
}
</script>

<style scoped>
.app-header {
  background-color: #c9c5c5;
  padding: 15px;
  border-radius: 5px;
  font-size: 22px;
}

.app-header a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
}

.app-header a.router-link-exact-active {
  color: #42b983;
}
</style>
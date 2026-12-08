<template>
  <aside class="sidebar"></aside>
</template>

<script>
export default {
  name: 'AppSidebar'
}
</script>

<style scoped>
.sidebar {
  width: 150px;
  flex-shrink: 0;
  background: #c9c5c5;
  border-radius: 5px;
}

@media (max-width: 700px) {
  .sidebar {
    display: none;
  }
}
</style>
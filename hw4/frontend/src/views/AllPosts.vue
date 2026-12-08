<template>
  <div class="home">
    <AppSidebar />

    <section class="center">
      <button class="btn" @click="logout">Logout</button>

      <router-link
        v-for="post in posts"
        :key="post.id"
        :to="'/post/' + post.id"
        class="card"
      >
        <div class="date">{{ formatDate(post.date) }}</div>
        <div class="body">{{ post.body }}</div>
      </router-link>

      <p v-if="posts.length === 0">No posts yet.</p>

      <div class="actions">
        <button class="btn" @click="$router.push('/addpost')">Add post</button>
        <button class="btn" @click="deleteAll">Delete all</button>
      </div>
    </section>

    <AppSidebar />
  </div>
</template>

<script>
import AppSidebar from '../components/AppSidebar.vue'

export default {
  name: 'AllPosts',
  components: { AppSidebar },
  data() {
    return {
      posts: []
    }
  },
  methods: {
    fetchPosts() {
      fetch('http://localhost:3000/api/posts', {
        headers: { Authorization: 'Bearer ' + this.$store.state.token }
      })
        .then((response) => {
          if (response.status === 401) {
            this.logout() // token expired or invalid
            return null
          }
          if (!response.ok) throw new Error('Request failed: ' + response.status)
          return response.json()
        })
        .then((data) => {
          if (data) this.posts = data
        })
        .catch((err) => console.log(err.message))
    },
    deleteAll() {
      if (!confirm('Delete all posts?')) return
      fetch('http://localhost:3000/api/posts', {
        method: 'DELETE',
        headers: { Authorization: 'Bearer ' + this.$store.state.token }
      })
        .then((response) => {
          if (!response.ok) throw new Error('Request failed: ' + response.status)
          this.posts = []
        })
        .catch((err) => console.log(err.message))
    },
    logout() {
      this.$store.dispatch('logout')
      this.$router.push('/login')
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    }
  },
  mounted() {
    this.fetchPosts()
  }
}
</script>

<style scoped>
.home {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: #dcdcdc;
  border-radius: 5px;
}

.center {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: stretch;
}

.card {
  display: block;
  padding: 12px 16px;
  background: #c9c5c5;
  border-radius: 12px;
  color: #2c3e50;
  text-decoration: none;
  text-align: left;
}

.card .date {
  text-align: right;
  margin-bottom: 15px;
}

.actions {
  display: flex;
  justify-content: space-between;
  margin-top: 5px;
}

.btn {
  align-self: center;
  padding: 6px 18px;
  border: none;
  border-radius: 12px;
  background: #7ea6d9;
  cursor: pointer;
}
</style>
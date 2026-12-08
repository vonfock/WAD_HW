<template>
  <main class="auth">
    <form class="auth-form" novalidate @submit.prevent="login">
      <div class="row">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" placeholder="Email" required>
      </div>

      <div class="row">
        <label for="password">Password</label>
        <input id="password" v-model="password" type="password" placeholder="Password" required>
      </div>

      <div v-if="error" class="validation-errors">
        <p>{{ error }}</p>
      </div>

      <div class="buttons">
        <button type="submit">Login</button>
        <span>Or</span>
        <button type="button" @click="$router.push('/signup')">Signup</button>
      </div>
    </form>
  </main>
</template>

<script>
export default {
  name: 'LoginView',
  data() {
    return {
      email: '',
      password: '',
      error: ''
    }
  },
  methods: {
    login() {
      this.error = ''
      fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: this.email, password: this.password })
      })
        .then((response) => response.json().then((data) => ({ ok: response.ok, data })))
        .then(({ ok, data }) => {
          if (!ok) {
            this.error = data.error
            return
          }
          this.$store.dispatch('login', data.token) // save the JWT
          this.$router.push('/')                    // go to the home page
        })
        .catch((err) => (this.error = err.message))
    }
  }
}
</script>

<style scoped>
.auth {
  display: flex;
  justify-content: center;
  padding: 20px 10px;
  background: #c9c5c5;
  border-radius: 5px;
}

.auth-form {
  width: 420px;
  padding: 20px;
  background: #e9eee2;
  border-radius: 12px;
}

.row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.row label {
  width: 90px;
  text-align: right;
  font-size: 18px;
}

.row input {
  flex: 1;
  box-sizing: border-box;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
}

.buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.buttons button {
  padding: 7px 16px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  background: #7ea6d9;
}

.validation-errors {
  color: #b00020;
  margin-bottom: 10px;
  text-align: left;
}

.validation-errors p {
  margin: 0 0 4px;
  font-weight: bold;
}

.validation-errors ul {
  margin: 0;
  padding-left: 18px;
}
</style>
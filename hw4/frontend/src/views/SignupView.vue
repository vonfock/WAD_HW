<template>
  <main class="auth">
    <form class="auth-form" novalidate @submit.prevent="validateForm">
      <div class="row">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="email"
          type="email"
          placeholder="Email"
          @input="emailTouched = true"
          required
        >
      </div>

      <div v-if="emailTouched && emailError" class="validation-errors">
        <p>{{ emailError }}</p>
      </div>

      <div class="row">
        <label for="password">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="Password"
          @input="passwordTouched = true"
          required
        >
      </div>

      <div v-if="passwordTouched && passwordErrors.length" class="validation-errors">
        <p>The password is not valid</p>
        <ul>
          <li v-for="error in passwordErrors" :key="error">
            {{ error }}
          </li>
        </ul>
      </div>

      <div v-if="serverError" class="validation-errors">
        <p>{{ serverError }}</p>
      </div>

      <div class="buttons">
        <button type="submit">Signup</button>
      </div>
    </form>
  </main>
</template>

<script>
export default {
  name: 'SignupView',
  data() {
    return {
      email: '',
      password: '',
      emailTouched: false,
      passwordTouched: false,
      serverError: ''
  }
},
  computed: {
    emailError() {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailPattern.test(this.email)) {
        return 'Please enter a valid email address'
      }
      return ''
    },
    passwordErrors() {
      const errors = []
      const password = this.password

      if (password.length < 8 || password.length >= 15) {
        errors.push('Password must be at least 8 characters and less than 15 characters')
      }
      if (!/[A-Z]/.test(password)) {
        errors.push('Includes at least one uppercase alphabet character')
      }
      if ((password.match(/[a-z]/g) || []).length < 2) {
        errors.push('Includes at least two lowercase alphabet characters')
      }
      if (!/[0-9]/.test(password)) {
        errors.push('Includes at least one numeric value')
      }
      if (!/^[A-Z]/.test(password)) {
        errors.push('It should start with an uppercase letter')
      }
      if (!password.includes('_')) {
        errors.push('It should include the character "_"')
      }

      return errors
    }
  },
  methods: {
    validateForm() {
  this.emailTouched = true
  this.passwordTouched = true
  this.serverError = ''

  // stop if the form is invalid
  if (this.emailError || this.passwordErrors.length) return

  fetch('http://localhost:3000/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: this.email, password: this.password })
  })
    .then((response) => response.json().then((data) => ({ ok: response.ok, data })))
    .then(({ ok, data }) => {
      if (!ok) {
        this.serverError = data.error
        return
      }
      this.$store.dispatch('login', data.token) // save the JWT
      this.$router.push('/')                    // go to the home page
    })
    .catch((err) => (this.serverError = err.message))
},
    validatePassword() {
      this.passwordTouched = true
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
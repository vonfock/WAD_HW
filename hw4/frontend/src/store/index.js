import { createStore } from 'vuex'

export default createStore({
  state: {
    token: localStorage.getItem('token') // survives a page refresh
  },
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  mutations: {
    setToken(state, token) {
      state.token = token
    },
    clearToken(state) {
      state.token = null
    }
  },
  actions: {
    login({ commit }, token) {
      localStorage.setItem('token', token)
      commit('setToken', token)
    },
    logout({ commit }) {
      localStorage.removeItem('token')
      commit('clearToken')
    }
  },
  modules: {}
})
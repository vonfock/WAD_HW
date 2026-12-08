import { createRouter, createWebHistory } from 'vue-router'
import AllPosts from '../views/AllPosts.vue'
import APost from '../views/APost.vue'
import AddPost from '../views/AddPost.vue'
import Signup from '../views/SignupView.vue'
import Login from '../views/LoginView.vue'
import store from '../store'             
import Contact from '../views/ContactView.vue'         // NEW: so the router can check the token

const routes = [
  { path: '/', name: 'home', component: AllPosts },
  { path: '/addpost', name: 'addpost', component: AddPost },
  { path: '/post/:id', name: 'post', component: APost },
  { path: '/contact', name: 'contact', component: Contact },
  { path: '/signup', name: 'signup', component: Signup },
  { path: '/login', name: 'login', component: Login }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

// NEW: runs before every page change
const publicPages = ['/login', '/signup', '/contact']

router.beforeEach((to) => {
  // "to" is the page the user is trying to open
  if (!publicPages.includes(to.path) && !store.getters.isLoggedIn) {
    return '/login' // not public and not logged in -> redirect
  }
  // returning nothing means "go ahead"
})

export default router
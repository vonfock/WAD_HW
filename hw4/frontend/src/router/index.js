import { createRouter, createWebHistory } from 'vue-router'
import AllPosts from '../views/AllPosts.vue'
import APost from '../views/APost.vue'
import AddPost from '../views/AddPost.vue'
import Signup from '../views/SignupView.vue'

const routes = [
  { path: '/', name: 'home', component: AllPosts },
  { path: '/addpost', name: 'addpost', component: AddPost },
  { path: '/post/:id', name: 'post', component: APost },
  { path: '/signup', name: 'signup', component: Signup }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import GoBack from './components/GoBack.vue'
import i18n from './plugins/i18n.js'

const app=createApp(App)
app.use(router)
app.component('GoBack',GoBack)//注册全局组件
app.mount('#app')
app.use(i18n, {
  greetings: {
    hello: 'Bonjour!',
    bye: 'Au revoir!'
  },
  nav: {
    home: 'Accueil',
    about: 'À propos'
  }
})
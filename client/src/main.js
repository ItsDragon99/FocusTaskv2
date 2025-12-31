// import './assets/main.css'
// import './assets/tailwind.css';

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { i18n } from './i18n'
import { isDark } from './helpers/theme'

import "@fontsource-variable/archivo/wdth.css"
import "@fontsource/ibm-plex-mono/400.css"
import "@fontsource/ibm-plex-mono/500.css"
import "../src/assets/styles/main.css"




// Before mounting, so a dark page never flashes white
document.documentElement.classList.toggle('dark', isDark())

const pinia = createPinia()
const app = createApp(App)


app.use(router)
app.use(pinia)
app.use(i18n)
app.mount('#app')
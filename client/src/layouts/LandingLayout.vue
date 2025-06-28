<template>
  <Navbar />
  <router-view v-slot="{ Component }">
    <component :is="Component" />
  </router-view>
  <Footer />
</template>

<script>
import Footer from '@/views/Landing/components/Footer.vue'
import Navbar from '@/views/Landing/components/Header.vue'

export default {
  components: {
    Footer,
    Navbar
  }
}
</script>

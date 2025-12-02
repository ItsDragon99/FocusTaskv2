<template>
  <div class="flex min-h-screen flex-col">
    <Navbar />
    <div class="flex flex-1 flex-col [&>*]:flex-1">
      <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view>
    </div>
    <Footer />
  </div>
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

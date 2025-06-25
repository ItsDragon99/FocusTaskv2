
<template>
  <div class="layout">
    <Navbar />
    
    <Transition >
      <router-view />
    </Transition>

    <Footer />
  </div>
</template>

<script>
import Footer from '@/views/Landing/components/Footer.vue';
import Navbar from '@/views/Landing/components/Header.vue';
export default {
    components: {
        Footer,
        Navbar
    }
}
</script>
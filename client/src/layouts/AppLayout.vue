<template>
    <Navbar></Navbar>
    <main>
        <slot></slot>
    </main>
    <Footer></Footer>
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
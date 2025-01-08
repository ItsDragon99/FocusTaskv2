<template>
    <div>
        <Navbar></Navbar>
        <main>
            <slot></slot>
        </main>
        <Footer></Footer>
    </div>

</template>
<script>
import Footer from '@/components/Landing/Footer.vue';
import Navbar from '@/components/Landing/Header.vue';
export default {
    components: {
        Footer,
        Navbar
    }
}
</script>
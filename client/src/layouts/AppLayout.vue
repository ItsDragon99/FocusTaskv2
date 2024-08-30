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
import Footer from '@/components/Footer.vue';
import Navbar from '@/components/Header.vue';
export default {
    components: {
        Footer,
        Navbar
    }
}
</script>
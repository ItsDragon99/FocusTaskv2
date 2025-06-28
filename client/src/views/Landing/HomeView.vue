<template>
    <main>
        <Hero></Hero>
        <Features></Features>
        <Testimonial></Testimonial>
        <CTA></CTA>
    </main>
</template>

<script>

import Hero from './components/Home/Hero.vue';
import Features from './components/Home/Features.vue';
import Testimonial from './components/Home/Testimonial.vue';
import CTA from './components/Home/CTA.vue';
export default {
    name: 'Home',
    components: {
        Hero,
        Features,
        Testimonial,
        CTA
    }
}
</script>
<template>
    <Hero></Hero>
    <Features></Features>
    <Testimonial></Testimonial>
    <CTA></CTA>
</template>

<script>

import Hero from '@/components/Landing/Home/Hero.vue';
import Features from '@/components/Landing/Home/Features.vue';
import Testimonial from '@/components/Landing/Home/Testimonial.vue';
import CTA from '@/components/Landing/Home/CTA.vue';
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
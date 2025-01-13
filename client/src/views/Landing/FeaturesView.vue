<template>
    <div>
        <Hero></Hero>
        <Hit></Hit>
        <Features></Features>
        <Dark></Dark>
    </div>
</template>

<script>

import Hero from '@/components/Landing/Features/Hero.vue';
import Features from '@/components/Landing/Features/Features.vue';
import Hit from '@/components/Landing/Features/Hit.vue';
import Dark from '@/components/Landing/Features/Dark.vue';

export default {
    name:'Home',
    components: {
        Hero,
        Features,
        Hit,
        Dark
    }
}
</script>
<template>
    <div>
        <Hero></Hero>
        <Hit></Hit>
        <Features></Features>
        <Dark></Dark>
    </div>
</template>

<script>

import Hero from '@/components/Features/Hero.vue';
import Features from '@/components/Features/Features.vue';
import Hit from '@/components/Features/Hit.vue';
import Dark from '@/components/Features/Dark.vue';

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
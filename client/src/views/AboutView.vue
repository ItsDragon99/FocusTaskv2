<template>
    <div>
        <Hero></Hero>
        <About></About>
        <Team></Team>
    </div>
</template>

<script>

import Hero from '@/components/About/Hero.vue';
import About from '@/components/About/About.vue';
import Team from '@/components/About/Team.vue';

export default {
    name:'Home',
    components: {

        Hero,
        About,
        Team

    }
}
</script>
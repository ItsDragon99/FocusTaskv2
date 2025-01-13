<template>
    <div>
        <Hero></Hero>
        <About></About>
        <Team></Team>
    </div>
</template>

<script>

import Hero from '@/components/Landing/About/Hero.vue';
import About from '@/components/Landing/About/About.vue';
import Team from '@/components/Landing/About/Team.vue';

export default {
    name:'Home',
    components: {
        Hero,
        About,
        Team

    }
}
</script>
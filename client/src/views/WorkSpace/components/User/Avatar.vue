<template>
    <img v-if="user.photo" :src="user.photo" :alt="user.name" :title="user.name" class="h-full w-full rounded-full object-cover" />
    <div v-else
        class="h-full w-full rounded-full dark:bg-gray-300 bg-black flex items-center justify-center dark:text-black text-white"
        :title="user.name">
        {{ user.nickname ? user.nickname.charAt(0).toUpperCase() : (user.name ?
            user.name.charAt(0).toUpperCase() : 'N/A') }}
    </div>
    
</template>

<script>
export default{
    props: {
        user: {
            type: Object,
            required: true,
        },
    },
}
</script>
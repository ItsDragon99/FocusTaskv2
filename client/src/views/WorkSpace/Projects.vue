<template>
    <div
        class="w-full h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center  justify-start overflow-y-auto ">
        <div class="px-4 py-6 z-20 text-white">

            Estklajdlkas
            {{ projectId }}
        </div>

    </div>
</template>

<script>
export default {
    props: ['userId', 'projectId']


}
</script>
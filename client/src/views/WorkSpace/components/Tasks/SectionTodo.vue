<template>
    <div :class="[
        'flex flex-col gap-4 p-4 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 transition-colors',
        bgColor
    ]">
        <h1 class="text-xl font-semibold text-center text-black dark:text-white tracking-wide">
            {{ title }}
        </h1>
        <section v-draggable="dragOptions" :data-status="status"
            class="flex flex-col gap-4 min-h-[400px] h-full bg-gray-100 dark:bg-gray-800 rounded-xl p-4 overflow-auto" :class="[
                'touch-pan-y',
                'md:min-h-[400px] ',
                'max-h-[40vh]',
                'overscroll-contain'
            ]" style="cursor: grab;" @mousedown="e => e.target.style.cursor = 'grabbing'"
            @mouseup="e => e.target.style.cursor = 'grab'">
            <div v-for="item in items" :key="item.id" :data-id="item.id"
                class="bg-white dark:bg-slate-800 rounded-xl px-4 py-5 text-black dark:text-white border border-gray-300 dark:border-slate-700 shadow hover:shadow-lg transition-all">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 gap-2 sm:gap-0">
                    <h2 class="font-bold text-lg truncate w-full">{{ item.title }}</h2>
                    <span :class="{
                        'bg-green-500': item.status === 'completed',
                        'bg-yellow-500': item.status === 'in-progress',
                        'bg-red-500': item.status === 'pending'
                    }" class="text-xs text-white px-3 py-1 rounded font-medium shadow self-end sm:self-auto">
                        {{ item.status }}
                    </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">{{ item.description }}</p>
                <div class="flex justify-between items-center mt-4 text-xs">
                    <span class="text-gray-500 dark:text-gray-400">
                        🗓️ {{ item.due_date ? new Date(item.due_date).toLocaleDateString() : 'Sin fecha' }}
                    </span>
                    <span :class="{
                        'text-red-500': item.priority === 'high',
                        'text-yellow-400': item.priority === 'medium',
                        'text-green-500': item.priority === 'low'
                    }" class="font-bold uppercase tracking-wide">
                        {{ item.priority }}
                    </span>
                </div>
            </div>
        </section>
    </div>
</template>


<script setup>
import { vDraggable } from 'vue-draggable-plus'

const props = defineProps({
    title: String,
    items: Array,
    group: String,
    bgColor: {
        type: String,
        default: 'bg-slate-700'
    },
    onUpdate: Function,
    onAdd: Function,
    onRemove: Function,
    status: {
        type: String,
        required: true
    }
})

const dragOptions = [
    props.items,
    {
        animation: 2500,
        ghostClass: 'ghost',
        group: props.group,
        onUpdate: props.onUpdate,
        onAdd: props.onAdd,
        onRemove: props.onRemove
    }
]
</script>

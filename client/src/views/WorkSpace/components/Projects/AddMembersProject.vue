<template>
    <div class="w-full space-y-4">
        <div class="flex flex-col md:flex-row items-end gap-4 w-full">
            <Input label-value="Miembros" type="search" v-model="search" placeholder="Buscar miembro..."
                class="w-full md:flex-1 md:min-w-0" />
            <!-- <Button mode="secondary" :action="onSearch"
                class="h-10 w-full md:w-28 flex items-center justify-center px-3">
                <SearchIcon class="w-5 h-5 text-gray-500 hover:text-black " />
            </Button> -->

            <Button mode="secondary" :action="(e) => { e.preventDefault(); e.stopPropagation(); onSearch(); }"
                :type="'button'" class="h-10 w-full md:w-28 flex items-center justify-center px-3">

                <SearchIcon class="w-5 h-5 text-gray-500 hover:text-black" />
            </Button>

        </div>



        <div v-if="users.length > 0" class="space-y-2 max-h-44 overflow-y-auto">
            <div v-for="user in users" :key="user._id" @click="() => selectThisUser(user)" class="flex items-center gap-4 p-3 rounded-xl border border-gray-900 dark:border-gray-600
                hover:bg-gray-50 dark:hover:bg-gray-700 transition cursor-pointer">

                <div class="flex-shrink-0 h-10 w-10 md:h-14 md:w-14">
                    <Avatar :user="user" />
                </div>
                <div class="min-w-0">
                    <p class="text-sm font-semibold text-black dark:text-white truncate">
                        {{ user.name || 'Nombre no disponible' }}
                    </p>
                    <p class="text-xs text-gray-500 truncate">
                        {{ user.nickname ? `@${user.nickname}` : user.email }}
                    </p>
                </div>
            </div>
        </div>

        <p v-if="users === null && search !== null" class="text-sm text-gray-500 italic">No se encontraron usuarios.</p>

        <div v-if="selectedUsers.length > 0"
            class="w-full space-y-2 pt-4 border-t border-gray-200 dark:border-gray-700 max-h-48 overflow-y-auto">
            <h3 class="text-sm font-medium text-gray-700 dark:text-gray-200">Miembros seleccionados:</h3>
            <div class="flex flex-wrap gap-2 w-full">
                <div v-for="user in selectedUsers" :key="user._id"
                    class="w-full flex items-center gap-4 p-3 rounded-xl border border-gray-900 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition cursor-pointer">
                    <div class="flex-shrink-0 h-10 w-10 md:h-14 md:w-14">
                        <Avatar :user="user" />
                    </div>

                    <div class="min-w-0 flex-1">
                        <p class="text-sm font-semibold text-black dark:text-white truncate">
                            {{ user.name || 'Nombre no disponible' }}
                        </p>
                        <p class="text-xs text-gray-500 truncate">
                            {{ user.nickname ? `@${user.nickname}` : user.email }}
                        </p>
                    </div>
                    <button @click.stop="deleteThisUser(user)" class="text-red-500 hover:text-red-700">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import Input from "@/components/Common/Inputs/Input.vue";
import SearchIcon from "@/assets/icons/SearchIcon.vue";
import Avatar from "../User/Avatar.vue";
import { useUserStore } from "@/stores/userStore";
import Button from "@/components/Common/Buttons/Button.vue";

const props = defineProps({
    usersInProject: {
        type: Array,
        required: false,
        default: () => ([])
    }
});
onMounted(() => {
    const { usersInProject } = props;
    if (usersInProject && usersInProject.length > 0) {
        selectedUsers.value = usersInProject;
    }
});
const search = ref("");
const users = ref([]);
const selectedUsers = ref([]);

const emit = defineEmits(['update:members']);

const updateEmitMembers = () => {
    const membersID = selectedUsers.value.map(u => u._id);
    emit('update:members', membersID);
};


const onSearch = async () => {
    const { searchUser } = useUserStore();
    if (search.value.trim() === "") {
        users.value = [];
        return;
    }

    const result = await searchUser(search.value);
    users.value = result && result.length > 0 ? result : [];
};

const selectThisUser = (user) => {
    const exists = selectedUsers.value.some(u => u._id === user._id);
    if (!exists) {
        selectedUsers.value.push(user);
        users.value = users.value.filter(u => u._id !== user._id);
        updateEmitMembers();
    }
};

const deleteThisUser = (user) => {
    const index = selectedUsers.value.findIndex(u => u._id === user._id);
    if (index !== -1) {
        selectedUsers.value.splice(index, 1);
        users.value.push(user);
        updateEmitMembers();
    }
};


</script>

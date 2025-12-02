<template>
    <div class="space-y-3">
        <div class="flex items-end gap-2">
            <Input :label-value="$t('project.invite')" type="search" v-model="search" :placeholder="$t('project.searchMember')"
                class="min-w-0 flex-1" @keydown.enter.prevent="onSearch" />
            <Button mode="secondary" type="button" :action="onSearch">
                <SearchIcon class="h-4 w-4" />{{ $t('project.searchButton') }}
            </Button>
        </div>

        <ul v-if="users.length" class="max-h-44 divide-y divide-rule overflow-y-auto rounded border border-rule dark:divide-rule-dark dark:border-rule-dark">
            <li v-for="user in users" :key="user._id">
                <button type="button" @click="selectThisUser(user)"
                    class="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-rack dark:hover:bg-white/10">
                    <span class="h-8 w-8 flex-shrink-0"><Avatar :user="user" /></span>
                    <span class="min-w-0 flex-1">
                        <span class="block truncate text-sm font-semibold">{{ user.name }}</span>
                        <span class="block truncate text-xs text-muted dark:text-muted-dark">{{ user.nickname ? `@${user.nickname}` : user.email }}</span>
                    </span>
                    <span class="text-sm font-semibold text-signal dark:text-signal-light">{{ $t('project.add') }}</span>
                </button>
            </li>
        </ul>
        <p v-else-if="searched" class="text-sm text-muted dark:text-muted-dark">{{ $t('project.noUsers') }}</p>

        <div v-if="selectedUsers.length">
            <p class="mb-2 text-sm font-semibold text-ink-soft dark:text-muted-dark">{{ $t('project.membersAndInvited') }}</p>
            <ul class="flex flex-wrap gap-2">
                <li v-for="user in selectedUsers" :key="user._id"
                    class="flex items-center gap-2 rounded-full border border-ink/70 py-1 pl-1 pr-2 text-sm dark:border-rule-dark">
                    <span class="h-6 w-6"><Avatar :user="user" /></span>
                    <span class="max-w-[10rem] truncate">{{ user.name }}</span>
                    <button type="button" @click="deleteThisUser(user)" :aria-label="$t('project.removeInvite', { name: user.name })"
                        class="grid h-5 w-5 place-items-center rounded-full text-muted dark:text-muted-dark hover:bg-alert hover:text-white">
                        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2.6"><path stroke-linecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import Input from "@/components/common/Inputs/Input.vue";
import SearchIcon from "@/assets/icons/SearchIcon.vue";
import Avatar from "../User/Avatar.vue";
import { useUserStore } from "@/stores/userStore";
import Button from "@/components/common/Buttons/Button.vue";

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
const searched = ref(false);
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
    const taken = new Set(selectedUsers.value.map(u => u._id));
    users.value = (result ?? []).filter(u => !taken.has(u._id));
    searched.value = true;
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
        updateEmitMembers();
    }
};


</script>

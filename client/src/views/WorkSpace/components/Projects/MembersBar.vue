<template>
    <div
        class="flex-1 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300">
        <div class="flex items-center justify-between mb-8">
            <h2 class="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <span>Miembros</span>
                <span class="text-sm font-normal text-gray-500 dark:text-gray-400">({{ members.length }})</span>
            </h2>
            <div>
                <Modal :modalProps="modal" @closeModal="closeModal">
                    <template #trigger>
                        <Button :action="openModal" mode="neutral" class="hover:scale-105 transition-transform">
                            {{ modal.title }}
                        </Button>
                    </template>

                    <template #content>
                        <div class="w-full flex flex-col gap-6">
                            <div v-if="members.length > 0" class="grid grid-cols-2 md:grid-cols-3  gap-2 md:gap-4">
                                <div v-for="member in members" :key="member._id"
                                    class="flex flex-col items-center bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-700 rounded-xl shadow p-4 gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-transparent hover:border-blue-300 dark:hover:border-blue-600">
                                    <Avatar :user="member"
                                        class=" rounded-full border-2 border-blue-400 dark:border-blue-500 shadow transform hover:scale-105 transition-transform" />
                                    <div class="text-center">
                                        <h3 class="text-base font-semibold text-gray-900 dark:text-white">
                                            {{ member.name }}
                                        </h3>
                                        <span v-if="member.nickname"
                                            class="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-medium px-2 py-1 rounded-full block mt-1 shadow-sm">
                                            @{{ member.nickname }}
                                        </span>
                                        <p class="text-xs text-gray-600 dark:text-gray-300 mt-1 break-all">
                                            {{ member.email }}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div v-else
                                class="flex flex-col items-center text-gray-500 dark:text-gray-400 italic bg-gray-50 dark:bg-slate-700 py-8 rounded-xl">
                                <svg class="w-12 h-12 mb-3 text-gray-400 dark:text-gray-600 animate-bounce" fill="none"
                                    stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M15 19l-3-3-3 3M12 16v6m8-11a8 8 0 11-16 0 8 8 0 0116 0z" />
                                </svg>
                                No hay miembros aún
                            </div>
                        </div>
                    </template>
                </Modal>
            </div>
        </div>

        <div v-if="members.length > 0" class="flex flex-wrap justify-center gap-6">
            <div v-for="member in members.slice(0, 14)" :key="member._id"
                class="group relative w-20 h-20 rounded-full overflow-hidden flex items-center justify-center border-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-slate-700 hover:ring-4 hover:ring-blue-300 dark:hover:ring-blue-500 transition-all duration-300 transform hover:scale-110"
                title="Ver perfil">
                <Avatar :user="member" class="w-16 h-16 transition-transform group-hover:scale-105" />
                <div
                    class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-full">
                </div>
            </div>
        </div>

        <div v-else
            class="text-gray-500 dark:text-gray-400 italic bg-gray-50 dark:bg-slate-700 py-8 rounded-xl mt-6 text-center shadow-inner">
            No hay miembros
        </div>

        <div v-if="invitations.length > 0" class="mt-8">
            <h3 class="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-3">
                Invitaciones pendientes ({{ invitations.length }})
            </h3>
            <ul class="flex flex-wrap gap-3">
                <li v-for="invitation in invitations" :key="invitation._id"
                    class="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-dashed border-gray-300 dark:border-gray-600 opacity-80">
                    <div class="h-8 w-8">
                        <Avatar :user="invitation.invitee" />
                    </div>
                    <span class="text-sm">{{ invitation.invitee.name }}</span>
                    <button v-if="isOwner" @click="cancel(invitation)" title="Cancelar invitación"
                        class="text-red-500 hover:text-red-700 text-lg leading-none">&times;</button>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import Avatar from "../User/Avatar.vue";
import Modal from "@/components/common/Modal/Modal.vue";
import Button from "@/components/common/Buttons/Button.vue";
import { onMounted, reactive, ref } from "vue";
import { getProjectInvitationsService, cancelInvitationService } from "@/services/invitationService";

const props = defineProps({
    members: {
        type: Array,
        default: () => [],
    },
    projectId: {
        type: String,
        required: false,
    },
    isOwner: {
        type: Boolean,
        default: false,
    },
});

const invitations = ref([]);

onMounted(async () => {
    if (props.projectId)
        invitations.value = await getProjectInvitationsService(props.projectId) ?? [];
});

const cancel = async (invitation) => {
    if (await cancelInvitationService(invitation._id))
        invitations.value = invitations.value.filter(i => i._id !== invitation._id);
};

const modal = reactive({
    title: "Ver todos los miembros",
    show: false,
});

const openModal = () => {
    modal.show = true;
};

const closeModal = () => {
    modal.show = false;
};

const { members } = props;
</script>

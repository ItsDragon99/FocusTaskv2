import {
    getMyInvitations, getProjectInvitations,
    acceptInvitation, declineInvitation, cancelInvitation
} from "@/api/invitationApi";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const getMyInvitationsService = tryCatchUtil(async () => {
    const response = await getMyInvitations();
    return response.data.data;
}, { setErrorInStore: false });

export const getProjectInvitationsService = tryCatchUtil(async (projectId) => {
    const response = await getProjectInvitations(projectId);
    return response.data.data;
}, { setErrorInStore: false });

export const acceptInvitationService = tryCatchUtil(async (id) => {
    const response = await acceptInvitation(id);
    return response.status === 200;
});

export const declineInvitationService = tryCatchUtil(async (id) => {
    const response = await declineInvitation(id);
    return response.status === 200;
});

export const cancelInvitationService = tryCatchUtil(async (id) => {
    const response = await cancelInvitation(id);
    return response.status === 204;
});

import axios from "axios";

const INVITATION_ENDPOINT = '/api/v1/invitation';

export const getMyInvitations = () =>
    axios.get(`${INVITATION_ENDPOINT}/me`);

export const getProjectInvitations = (projectId) =>
    axios.get(`${INVITATION_ENDPOINT}/project/${projectId}`);

export const acceptInvitation = (id) =>
    axios.post(`${INVITATION_ENDPOINT}/${id}/accept`);

export const declineInvitation = (id) =>
    axios.post(`${INVITATION_ENDPOINT}/${id}/decline`);

export const cancelInvitation = (id) =>
    axios.delete(`${INVITATION_ENDPOINT}/${id}`);

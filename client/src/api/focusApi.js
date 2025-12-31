import axios from "axios";

const FOCUS_ENDPOINT = '/api/v1/focus';

export const createFocusSession = (task, minutes) =>
    axios.post(FOCUS_ENDPOINT, { task, minutes });

export const getFocusHeatmap = (tz) =>
    axios.get(`${FOCUS_ENDPOINT}/heatmap`, { params: { tz } });

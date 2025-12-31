import axios from "axios";

const PAYMENT_ENDPOINT = '/api/v1/payments';

export const createCheckout = () =>
    axios.post(`${PAYMENT_ENDPOINT}/checkout`);

export const createPortal = () =>
    axios.post(`${PAYMENT_ENDPOINT}/portal`);

export const syncPlan = () =>
    axios.post(`${PAYMENT_ENDPOINT}/sync`);

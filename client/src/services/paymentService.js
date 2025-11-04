import { createCheckout, createPortal } from "@/api/paymentApi";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const goToCheckoutService = tryCatchUtil(async () => {
    const response = await createCheckout();
    window.location.assign(response.data.data.url);
    return true;
});

export const goToPortalService = tryCatchUtil(async () => {
    const response = await createPortal();
    window.location.assign(response.data.data.url);
    return true;
});

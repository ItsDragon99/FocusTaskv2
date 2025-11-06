import { nextTick, onBeforeUnmount, watch } from 'vue';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Makes a teleported layer modal: everything else in <body> turns inert, focus stays inside
// and goes back to where it was on close. Layers stack, the newest one is the only live one.
export function useOverlay(open, layer, { onEscape } = {}) {
    let silenced = [];
    let returnTo = null;

    const onKey = (event) => {
        if (!layer.value || silenced === null) return;
        if (event.key === 'Escape' && onEscape) {
            event.stopPropagation();
            onEscape();
            return;
        }
        if (event.key !== 'Tab') return;
        const items = [...layer.value.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null);
        if (!items.length) return event.preventDefault();
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };

    const activate = async () => {
        returnTo = document.activeElement;
        await nextTick();
        if (!layer.value) return;
        silenced = [...document.body.children].filter(el => el !== layer.value && !el.inert && el.tagName !== 'SCRIPT');
        silenced.forEach(el => { el.inert = true; });
        document.body.style.overflow = 'hidden';
        layer.value.addEventListener('keydown', onKey);
        (layer.value.querySelector('[autofocus]') ?? layer.value.querySelector(FOCUSABLE) ?? layer.value).focus();
    };

    const release = () => {
        silenced.forEach(el => { el.inert = false; });
        silenced = [];
        if (![...document.body.children].some(el => el.inert)) document.body.style.overflow = '';
        returnTo?.focus?.();
        returnTo = null;
    };

    watch(open, (value) => (value ? activate() : release()), { immediate: true });
    onBeforeUnmount(() => { if (open.value) release(); });
}

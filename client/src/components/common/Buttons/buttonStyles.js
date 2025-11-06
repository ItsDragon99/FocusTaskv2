// One source for button looks, shared by <Button> and links styled as buttons
export const BASE = 'inline-flex min-h-[36px] items-center justify-center gap-2 rounded border px-3.5 py-1.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50';

// On the dark blueprint the main action turns white, like ink on a cyanotype
const solid = 'border-signal bg-signal text-white hover:border-signal-deep hover:bg-signal-deep dark:border-white dark:bg-white dark:text-signal-deep dark:hover:border-signal-light dark:hover:bg-signal-light';
const outline = 'border-rule bg-sheet text-ink hover:border-ink-soft hover:bg-paper dark:border-white/50 dark:bg-transparent dark:text-white dark:hover:border-white dark:hover:bg-white/10';
const quiet = 'border-transparent bg-rack text-ink hover:bg-rule dark:bg-white/10 dark:text-white dark:hover:bg-white/20';

export const MODES = {
    primary: solid,
    success: solid,
    secondary: outline,
    neutral: outline,
    default: quiet,
    warning: quiet,
    subtle: 'border-transparent text-ink-soft hover:bg-rack hover:text-ink dark:text-muted-dark dark:hover:bg-white/10 dark:hover:text-white',
    dangerSubtle: 'border-transparent text-alert hover:bg-alert/10 dark:text-alert-light dark:hover:bg-alert-light/10',
    destroy: 'border-alert bg-alert text-white hover:border-[#A8271F] hover:bg-[#A8271F]',
    // For buttons sitting on the blue grid
    onBlue: 'border-white bg-white text-signal-deep hover:border-signal-light hover:bg-signal-light',
    onBlueOutline: 'border-white/70 text-white hover:border-white hover:bg-white/15',
};

export const buttonClass = (mode = 'default') => `${BASE} ${MODES[mode] ?? MODES.default}`;

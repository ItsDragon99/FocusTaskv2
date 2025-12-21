// Elapsed time comes from timestamps, not from counting ticks, so a throttled background tab stays accurate
export const elapsedMs = ({ banked, runningSince }, now = Date.now()) =>
    banked + (runningSince ? now - runningSince : 0);

export const pause = (state, now = Date.now()) => ({ banked: elapsedMs(state, now), runningSince: null });

export const resume = (state, now = Date.now()) => ({ ...state, runningSince: now });

export const clock = (ms) => {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
};

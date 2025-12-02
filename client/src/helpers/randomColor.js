import { HEX_COLOR_REGEX } from "@/utils/regexUtils";
export const randomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

export const isColor = (value) => {
    return /^#([A-Fa-f0-9]{3,4}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{8})$/.test(value);
};
// Stable blue holder per project, so the same project keeps its color between loads
const HOLDERS = ['#174a96', '#246FE0', '#67acfa', '#1D4ED8'];
export const holderFor = (id = '') =>
    HOLDERS[[...String(id)].reduce((sum, char) => sum + char.charCodeAt(0), 0) % HOLDERS.length];

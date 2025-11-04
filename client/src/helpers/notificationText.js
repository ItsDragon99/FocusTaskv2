export const notificationText = ({ type, actor, title }) => {
    const who = actor?.name ?? 'Alguien';
    switch (type) {
        case 'reminder': return `Recordatorio: ${title}`;
        case 'assigned': return `${who} te asignó "${title}"`;
        case 'comment': return `${who} comentó en "${title}"`;
        case 'invitation': return `${who} te invitó a ${title}`;
        case 'billing': return `No pudimos cobrar ${title}, revisa tu método de pago`;
        default: return title;
    }
};

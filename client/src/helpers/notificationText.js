export const notificationText = ({ type, actor, title }) => {
    const who = actor?.name ?? 'Alguien';
    switch (type) {
        case 'reminder': return `Recordatorio: ${title}`;
        case 'assigned': return `${who} te asignó "${title}"`;
        case 'comment': return `${who} comentó en "${title}"`;
        case 'invitation': return `${who} te invitó a ${title}`;
        default: return title;
    }
};

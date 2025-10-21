const STATUS = { pending: 'Pendientes', 'in-progress': 'En progreso', completed: 'Completadas' };

export const activityText = ({ action, title, from, to, target }) => {
    switch (action) {
        case 'task.created': return `creó "${title}"`;
        case 'task.updated': return `editó "${title}"`;
        case 'task.moved': return `movió "${title}" de ${STATUS[from]} a ${STATUS[to]}`;
        case 'task.deleted': return `eliminó "${title}"`;
        case 'comment.created': return `comentó en "${title}"`;
        case 'attachment.added': return `adjuntó ${title}`;
        case 'member.joined': return 'se unió al proyecto';
        case 'member.left': return 'salió del proyecto';
        case 'member.removed': return `quitó a ${target?.name ?? 'un miembro'} del proyecto`;
        default: return action;
    }
};

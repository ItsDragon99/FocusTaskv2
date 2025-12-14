// Error messages are written in English in the code; this maps them to Spanish.
const es = {
    'Task not found': 'No se encontró la tarea',
    'Project not found': 'No se encontró el proyecto',
    'User not found': 'No se encontró el usuario',
    'Attachment not found': 'No se encontró el archivo',
    'Invitation not found': 'No se encontró la invitación',
    'Invitation not found or expired': 'La invitación no existe o ya expiró',
    'Resource not found': 'No se encontró el recurso',
    'Route not found': 'Esta ruta no existe',
    'No active session found. Please log in to continue.': 'No hay una sesión activa. Inicia sesión para continuar.',
    'Unauthorized': 'No autorizado',
    'Forbidden': 'No tienes permiso para hacer esto',
    'Invalid request': 'La solicitud no es válida',
    'Invalid data': 'Algunos datos no son válidos',
    'You do not have access to this project': 'No tienes acceso a este proyecto',
    'You can only modify your own account': 'Solo puedes modificar tu propia cuenta',
    'You can only delete your own comments': 'Solo puedes borrar tus propios comentarios',
    'You can only delete your own attachments': 'Solo puedes borrar tus propios archivos',
    'You are already on the Pro plan': 'Ya tienes el plan Pro',
    'There is no billing account yet': 'Todavía no tienes una cuenta de facturación',
    'Payments are not configured on this server': 'Los pagos no están configurados en este servidor',
    'This user is already a member or has a pending invitation': 'Esta persona ya es miembro o tiene una invitación pendiente',
    'Invalid email or password': 'El correo o la contraseña no son correctos',
    'Too many attempts, try again in a few minutes': 'Demasiados intentos, espera unos minutos y vuelve a intentar',
    'The owner cannot leave the project': 'El responsable no puede salir de su proyecto',
    'The invitee is required': 'Indica a quién quieres invitar',
    'The file is empty': 'El archivo está vacío',
    'The file cannot exceed 10 MB': 'El archivo no puede pasar de 10 MB',
    'The assignee must be a member of the project': 'La persona asignada debe ser miembro del proyecto',
    'Query parameter is required': 'Escribe algo para buscar',
    'A focus session lasts between 1 and 180 minutes': 'Una sesión de enfoque dura entre 1 y 180 minutos',
    'Email and password is required': 'Escribe tu correo y tu contraseña',
    'Database unavailable': 'La base de datos no está disponible, intenta de nuevo en un momento',
    'Connection refused': 'No se pudo conectar con un servicio, intenta de nuevo en un momento',
    'Internal server error': 'Ocurrió un error en el servidor',
    'Duplicate value. Please use different values.': 'Ese valor ya existe, usa otro.',
};

const patterns = [
    [/^(\w+) not found$/, 'No se encontró el recurso'],
    [/^The Free plan allows (\d+) projects, upgrade to Pro for more$/, 'El plan Free permite $1 proyectos, cámbiate a Pro para tener más'],
    [/^The Free plan allows teams of (\d+), upgrade to Pro for more$/, 'El plan Free permite equipos de $1 personas, cámbiate a Pro para tener más'],
    [/^Invalid value for field "(\w+)"$/, 'El valor del campo "$1" no es válido'],
    [/^(.+ already exists)\. Please use different values\.$/, (_, list) => `${list.replace(/ already exists/g, ' ya existe')}. Usa otro valor.`],
];

const translate = (message, lang) => {
    if (lang !== 'es' || !message) return message;
    if (es[message]) return es[message];
    const match = patterns.find(([regex]) => regex.test(message));
    return match ? message.replace(match[0], match[1]) : message;
};

module.exports = { translate };

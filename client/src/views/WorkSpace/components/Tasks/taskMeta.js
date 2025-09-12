export const STATUSES = [
    { value: 'pending', label: 'Pendientes' },
    { value: 'in-progress', label: 'En progreso' },
    { value: 'completed', label: 'Completadas' },
];

export const PRIORITIES = {
    high: { label: 'Alta', dot: 'bg-[#174a96]' },
    medium: { label: 'Media', dot: 'bg-[#246FE0]' },
    low: { label: 'Baja', dot: 'bg-[#67acfa]' },
};

export const isOverdue = (task) =>
    task.status !== 'completed' && task.due_date && new Date(task.due_date) < new Date();

export const shortDate = (date) =>
    date ? new Date(date).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }) : 'Sin fecha';

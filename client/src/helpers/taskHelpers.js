export const categorizeTasksByProgress = (tasks) => {
    const pending = [];
    const inProgress = [];
    const completed = [];
    
    tasks.forEach(task => {
        if (task.status === 'pending') {
            pending.push(task);
        } else if (task.status === 'in-progress') {
            inProgress.push(task);
        } else if (task.status === 'completed') {
            completed.push(task);
        }
    });
    
    return { pending, inProgress, completed };
}

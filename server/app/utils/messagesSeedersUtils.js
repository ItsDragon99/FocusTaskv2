const messageSeedSuccesFull = (modelName, action) => {
    let emoji = '🎉';
    if (action.toLowerCase().includes('delete')) {
        emoji = '🗑️';
    } else if (action.toLowerCase().includes('seed')) {
        emoji = '🌱';
    }
    return `✅ The ${modelName} has been ${action} successfully! ${emoji}`;
}
module.exports = messageSeedSuccesFull;
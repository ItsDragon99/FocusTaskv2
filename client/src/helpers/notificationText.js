const TYPES = ['reminder', 'assigned', 'comment', 'invitation', 'billing'];

export const notificationText = ({ type, actor, title }, t) =>
    TYPES.includes(type)
        ? t(`notifications.${type}`, { who: actor?.name ?? t('common.someone'), title })
        : title;

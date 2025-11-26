export const activityText = ({ action, title, from, to, target }, t) => {
    const key = `activity.${action}`;
    const params = {
        title,
        from: from && t(`status.${from}`),
        to: to && t(`status.${to}`),
        target: target?.name ?? t('common.aMember'),
    };
    const text = t(key, params);
    return text === key ? action : text;
};

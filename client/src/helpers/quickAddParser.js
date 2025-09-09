import * as chrono from 'chrono-node';

const PRIORITIES = {
    high: 'high', alta: 'high',
    medium: 'medium', media: 'medium',
    low: 'low', baja: 'low',
};

const matchesHandle = (member, handle) =>
    member.nickname?.toLowerCase() === handle ||
    member.email?.split('@')[0].toLowerCase() === handle ||
    member.name?.split(' ')[0].toLowerCase() === handle;

// "Review PR tomorrow 5pm !high @ana" -> { title, due_date, priority, user }
export const parseQuickAdd = (input, members = [], now = new Date()) => {
    let priority = null;
    let user = null;

    let text = input
        .replace(/(^|\s)!(\p{L}+)/gu, (match, space, word) => {
            const value = PRIORITIES[word.toLowerCase()];
            if (!value) return match;
            priority = value;
            return space;
        })
        .replace(/(^|\s)@([\w.-]+)/g, (match, space, handle) => {
            const member = members.find(m => matchesHandle(m, handle.toLowerCase()));
            if (!member) return match;
            user = member;
            return space;
        });

    // Spanish and English parsers can both match, keep the longest date expression
    const [date] = [chrono.es, chrono.en]
        .map(parser => parser.parse(text, now, { forwardDate: true })[0])
        .filter(Boolean)
        .sort((a, b) => b.text.length - a.text.length);
    if (date) text = text.replace(date.text, ' ');

    return {
        title: text.replace(/\s+/g, ' ').trim(),
        due_date: date ? date.start.date() : null,
        priority,
        user,
    };
};

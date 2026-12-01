import { TYPES } from '../data/Data';
import { todayString } from './helpers';

const sumAmounts = (list) => {
    let total = 0;
    for (let i = 0; i < list.length; i++) {
        total = total + list[i].amount;
    }
    return total;
};

const getStats = (items) => {
    const today = todayString();
    const owed = items.filter(item => item.recovered === false);
    const overdue = owed.filter(item => item.recoverBy < today);
    const byType = TYPES.map(type => {
        const ofType = owed.filter(item => item.type === type);
        return { type: type, count: ofType.length, total: sumAmounts(ofType) };
    });
    return {
        owedCount: owed.length,
        totalOwed: sumAmounts(owed),
        overdueCount: overdue.length,
        recoveredCount: items.length - owed.length,
        byType: byType,
    };
};

const formatStats = (stats) => {
    let text = 'Still owed: ' + stats.owedCount + ' ($' + stats.totalOwed.toFixed(2) + ')';
    text = text + '\nOverdue: ' + stats.overdueCount;
    text = text + '\nRecovered: ' + stats.recoveredCount;
    text = text + '\n\nStill owed by type:';
    for (let i = 0; i < stats.byType.length; i++) {
        const row = stats.byType[i];
        if (row.count > 0) {
            text = text + '\n' + row.type + ': ' + row.count + ' ($' + row.total.toFixed(2) + ')';
        }
    }
    return text;
};

export { getStats, formatStats };
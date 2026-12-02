const TYPES = ['Trip', 'Subscription', 'Meal', 'Other'];

const TYPE_COLORS = {
    Trip: 'skyblue',
    Subscription: 'khaki',
    Meal: 'lightgreen',
    Other: 'lightgray',
};

const startData = [
    { id: '1', name: 'Hotel share', date: '2026-11-20', amount: 80, type: 'Trip', recoverBy: '2026-12-10', recovered: false },
    { id: '2', name: 'Netflix', date: '2026-11-15', amount: 6, type: 'Subscription', recoverBy: '2026-11-28', recovered: false },
    { id: '3', name: 'Dinner', date: '2026-11-25', amount: 25.5, type: 'Meal', recoverBy: '2026-12-01', recovered: true },
];

export { TYPES, TYPE_COLORS, startData };
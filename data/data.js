const startData = {
    members: ['Bryan', 'Alex', 'Sam'],
    sections: [
        {
            title: 'One-off',
            bgcolor: 'skyblue',
            data: [
                { key: 'o1', name: 'Hotel', amount: 240, paidBy: 'Bryan', exclude: '' },
                { key: 'o2', name: 'Dinner', amount: 90, paidBy: 'Alex', exclude: 'Sam' },
            ],
        },
        {
            title: 'Monthly',
            bgcolor: 'khaki',
            data: [
                {
                    key: 'm1',
                    name: 'Netflix',
                    amount: 18,
                    paidBy: 'Bryan',
                    exclude: '',
                    billingDay: 15,
                    paid: { Bryan: true, Alex: false, Sam: false },
                },
            ],
        },
    ],
};

export { startData };
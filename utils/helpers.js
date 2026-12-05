const todayString = () => {
    const d = new Date();
    let month = d.getMonth() + 1;
    let day = d.getDate();
    if (month < 10) {
        month = '0' + month;
    }
    if (day < 10) {
        day = '0' + day;
    }
    return d.getFullYear() + '-' + month + '-' + day;
};

const validateForm = (name, amountText, recoverBy) => {
    if (name.trim() == '') {
        return 'Please enter a name.';
    }
    const amount = Number(amountText);
    if (amountText.trim() == '' || isNaN(amount) || amount <= 0) {
        return 'Amount must be a number greater than 0.';
    }
    const d = new Date(recoverBy);
        if (
            recoverBy.length != 10 ||
            recoverBy[4] != '-' ||
            recoverBy[7] != '-' ||
            isNaN(d.getTime()) ||
            d.toISOString().slice(0, 10) != recoverBy
            ) {
            return 'Recover-by date must look like 2026-12-31.';
            }
    return '';
};

export { todayString, validateForm };
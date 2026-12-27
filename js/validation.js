function setDateLimit(date) {
    date.min = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
}

function invalidField(section) {
    const date = section.querySelector('#date');
    if (date) {
        const time = section.querySelector('#time');
        setDateLimit(date);
        const requested = Date.parse(date.value + 'T' + time.value + '+05:30');
        const sunday = date.valueAsDate?.getUTCDay() === 0;
        date.setCustomValidity(sunday ? translate('The clinic is closed on Sundays. Choose Monday through Saturday.') : '');
        const hour = time.valueAsNumber / 3600000;
        const open = (hour >= 10 && hour < 14) || (hour >= 16 && hour < 22);
        let error = '';
        if (requested <= Date.now()) error = translate('Choose a future time in India.');
        else if (time.value && !open) error = translate('Choose a time during clinic hours, 10 AM to 2 PM or 4 PM to 10 PM IST.');
        time.setCustomValidity(error);
    }
    return [...section.querySelectorAll('input')].find(input => !input.validity.valid && input.willValidate);
}

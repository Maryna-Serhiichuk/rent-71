const getMonthName = (monthNumber) => {
    return new Intl.DateTimeFormat('uk-UA', { month: 'long' })
        .format(new Date(2000, monthNumber))
        .replace(/^./, (c) => c.toUpperCase())
}

// Місяць, що йде одразу після місяця останньої внесеної метрики
const nextMonth = (monthNumber) => (monthNumber + 1) % 12

// "Серпень - Жовтень" або просто "Жовтень", якщо період в один місяць
function getPeriodLabel(fromMonth, toMonth) {
    if (fromMonth === toMonth) return getMonthName(toMonth)
    return getMonthName(fromMonth) + ' - ' + getMonthName(toMonth)
}

module.exports = { getMonthName, nextMonth, getPeriodLabel }

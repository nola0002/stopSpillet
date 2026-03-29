const stopDate = document.querySelector('#stopDate')

const rofusDone = document.querySelector('#rofusDone')

const note = document.querySelector('#note')

const savePlanButton = document.querySelector('#savePlanBtn')

const resetButton = document.querySelector('#resetBtn')

const saveStatus = document.querySelector('#saveStatus')

const weeklySpend = document.querySelector('#weeklySpend')

const calcButton = document.querySelector('#calcBtn')

const saveSpendButton = document.querySelector('#saveSpendBtn')

const savedAmount = document.querySelector('#savedAmount')

const savedDetails = document.querySelector('#savedDetails')


let plan = {

    stopDateISO: '',

    rofusDone: false,

    note: '',

    weeklySpend: null,

}

function showStatus(text) {

    saveStatus.textContent = text

    setTimeout(function () {

        saveStatus.textContent = ''

    }, 1500)

}

function resetUI() {

    savedAmount.textContent = '—'

    savedDetails.textContent = ''

}

function getDaysBetween(date1, date2) {

    const ms = date2.getTime() - date1.getTime()

    const days = Math.floor(ms / (1000  *60*  60 * 24))

    return days

}

function formatDKK(number) {

    const rounded = Math.round(number)

    return rounded.toLocaleString('da-DK') + ' kr.'

}

function calculateSavings() {

    if (!plan.stopDateISO) {

        resetUI()

        savedDetails.textContent = 'Vælg en stop-dato først.'

        return

    }

    if (plan.weeklySpend === null || isNaN(plan.weeklySpend)) {

        resetUI()

        savedDetails.textContent = 'Skriv hvad du typisk brugte pr. uge.'

        return

    }

    const start = new Date(plan.stopDateISO)

    const end = new Date()

    start.setHours(0, 0, 0, 0)

    end.setHours(0, 0, 0, 0)

    const days = getDaysBetween(start, end)

    if (days < 0) {

        resetUI()

        savedDetails.textContent = 'Stop-datoen ligger i fremtiden.'

        return

    }

    const perDay = plan.weeklySpend / 7

    const saved = perDay * days

    savedAmount.textContent = formatDKK(saved)

    savedDetails.textContent =

        'Siden ' +

        plan.stopDateISO +

        ' (' +

        days +

        ' dage) med ca. ' +

        formatDKK(plan.weeklySpend) +

        ' pr. uge.'

}

savePlanButton.addEventListener('click', function () {

    plan.stopDateISO = stopDate.value

    plan.rofusDone = rofusDone.checked

    plan.note = note.value

    showStatus('Plan gemt (kun i denne session)')

    calculateSavings()

})

saveSpendButton.addEventListener('click', function () {

    plan.weeklySpend = Number(weeklySpend.value)

    showStatus('Beløb gemt (kun i denne session)')

    calculateSavings()

})

calcButton.addEventListener('click', function () {

    plan.stopDateISO = stopDate.value

    plan.weeklySpend = Number(weeklySpend.value)

    calculateSavings()

})

resetButton.addEventListener('click', function () {

    plan.stopDateISO = ''

    plan.rofusDone = false

    plan.note = ''

    plan.weeklySpend = null

    stopDate.value = ''

    rofusDone.checked = false

    note.value = ''

    weeklySpend.value = ''

    resetUI()

    showStatus('Nulstillet')

})
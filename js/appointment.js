// Set only after clinic verification. Fees are in rupees.
const paymentConfig = {
    payee: 'PRAMOD SAUDAGAR JADHAV',
    qrPath: '../assets/images/QR/QR-CODE.jpeg?v=20261226-1601',
    online: 200,
    offline: 200
};

const form = document.querySelector('#booking');
const { patientType, mode, channel, patient, mobile, email, date, time, reason, paid } = form.elements;
const panel = document.querySelector('#payment');
const qr = document.querySelector('#qr');
const notice = document.querySelector('#status');

const unavailable = 'QR payment is unavailable. Contact the clinic for verified payment instructions.';
const channels = document.querySelector('#channels');
const zoomNote = document.querySelector('#zoom-note');

function selectedDoctorName() {
    const selected = clinicDoctors.find(item => item.id === form.elements.doctor.value);
    return selected ? translate(selected.name) : '';
}

function isVideo() {
    return mode.value === 'online' && channel.value === 'video';
}

function consultationLabel() {
    if (mode.value === 'offline') return 'In-clinic (offline)';
    return isVideo() ? 'Zoom video (online)' : 'Voice call (online)';
}

function syncConsultation() {
    channels.disabled = channels.hidden = mode.value !== 'online';
    zoomNote.hidden = !isVideo();
}

const steps = [...form.querySelectorAll('.booking-step')];
const next = document.querySelector('#next');
const back = document.querySelector('#back');
const summary = document.querySelector('#booking-summary');
const actions = ['Continue', 'Continue', 'Continue', 'Review your request', 'Continue to payment', 'Share your screenshot', 'Open WhatsApp'];
let current = 0;
let statusKey = null;
let ready = false;

function details() {
    return [
        ['Doctor', selectedDoctorName()],
        ['Patient type', translate(patientType.value)],
        ['Patient', patient.value.trim()],
        ['Mobile', mobile.value],
        ['Email', email.value.trim()],
        ['Mode', translate(consultationLabel())],
        ['Preferred', date.value + ' ' + time.value + ' IST'],
        ['Reason', reason.value.trim()],
        ['Consultation fee', '₹' + paymentConfig[mode.value]]
    ].filter(([, value]) => value);
}

function renderReview() {
    summary.replaceChildren();
    for (const [label, value] of details()) {
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        term.textContent = translate(label);
        description.textContent = value;
        summary.append(term, description);
    }
}

function renderStep() {
    steps.forEach((step, index) => { step.hidden = current !== index; });
    document.querySelector('#step-number').textContent = translate('Step') + ' ' + (current + 1) + ' / ' + steps.length;
    form.querySelector('progress').value = current + 1;
    back.hidden = current === 0;
    next.textContent = translate(actions[current]);
    next.disabled = current === 5 && !ready;
    if (current === 4) renderReview();
    if (current === 5) {
        panel.hidden = !ready;
        notice.textContent = statusKey ? translate(statusKey) : selectedDoctorName() + ' · ₹'
            + paymentConfig[mode.value] + ' · ' + translate('Payee') + ': ' + paymentConfig.payee;
    }
    if (current === 6) {
        document.querySelector('#confirmation-note').textContent = translate(isVideo()
            ? 'After you pay ₹200 and send your screenshot on WhatsApp, the doctor will verify payment, confirm your time and send your Zoom link in the same chat.'
            : 'The doctor will confirm your appointment after checking payment and availability.');
    }
}

function paymentState(key) {
    statusKey = key;
    ready = !key;
    renderStep();
}

qr.onload = () => paymentState(null);
qr.onerror = () => paymentState(unavailable);

function goTo(index) {
    current = index;
    if (current === 5 && !ready) {
        if (!paymentConfig.payee || !paymentConfig.qrPath || !(paymentConfig[mode.value] > 0)) {
            paymentState(unavailable);
        } else {
            paymentState('Loading payment QR…');
            document.querySelector('#download').href = qr.src = paymentConfig.qrPath;
        }
    }
    renderStep();
    const heading = steps[current].querySelector('h2');
    heading.focus({ preventScroll: true });
    form.scrollIntoView({ block: 'start' });
}

function openWhatsApp() {
    const message = [
        translate('Hello Spandan Clinic, please review my appointment request.'),
        ...details().map(([label, value]) => translate(label) + ': ' + value),
        translate('I will attach my payment screenshot. Please verify payment and confirm availability.'),
        isVideo() && translate('Please send my Zoom link on WhatsApp after confirmation.')
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/918208160883?text=' + encodeURIComponent(message), '_blank', 'noopener');
}

form.addEventListener('submit', event => {
    event.preventDefault();
    for (let i = 0; i <= current; i++) {
        const invalid = invalidField(steps[i]);
        if (invalid) {
            if (i !== current) goTo(i);
            invalid.reportValidity();
            return;
        }
    }
    if (current >= 5 && !ready) return;
    if (current === 6) openWhatsApp();
    else goTo(current + 1);
});

form.addEventListener('input', event => {
    if (event.target === paid) return;
    paid.checked = false;
    date.setCustomValidity('');
    time.setCustomValidity('');
    syncConsultation();
});

back.addEventListener('click', () => goTo(current - 1));
document.addEventListener('clinic-language', renderStep);
window.addEventListener('pageshow', syncConsultation);
syncConsultation();
setDateLimit(date);
renderStep();
form.hidden = false;

const clinicDoctors = [
    {
        id: 'pramod',
        name: 'Dr. Pramod Saudagar Jadhav',
        photo: 'dr_image.png',
        email: 'jadhavprem04@gmail.com',
        qualification: 'BHMS (Homoeopathic Physician & Consultant)',
        details: [
            ['Medical registration no.', '67383'],
            ['Experience', '10 years'],
            ['Languages', 'Marathi, Hindi, English']
        ]
    },
    {
        id: 'second',
        name: 'Dr. Shital Pramod Jadhav',
        photo: 'Dr.Shital Pramod Jadhav.jpeg',
        qualification: 'BHMS (Homoeopathic Physician & Consultant)',
        details: [
            ['Medical registration no.', '75064'],
            ['Experience', '10 years'],
            ['Languages', 'Marathi, Hindi, English']
        ]
    }
];

(() => {
    const profiles = document.querySelector('#doctor-profiles');
    const options = document.querySelector('#doctor-options');
    const selected = new URLSearchParams(location.search).get('doctor');
    const home = document.body.hasAttribute('data-home');
    const heading = home ? 'h3' : 'h2';

    for (const doctor of clinicDoctors) {
        if (profiles) {
            const card = document.createElement('article');
            card.className = 'foundation-card doctor-card';
            const portrait = doctor.photo
                ? '<img loading="lazy" alt="" src="' + (home ? '' : '../') + 'assets/images/doctor/' + encodeURIComponent(doctor.photo) + '">'
                : '<i class="bi bi-person" aria-hidden="true"></i>';
            card.innerHTML = `
                <div class="doctor-avatar">${portrait}</div>
                <${heading} id="name-${doctor.id}">${doctor.name}</${heading}>
                <strong class="doctor-clinic">${doctor.qualification || 'Spandan Clinic'}</strong>
                <p>Online &amp; clinic consultations</p>
                <div class="doctor-contact">
                    <a href="tel:+918208160883"><i class="bi bi-telephone" aria-hidden="true"></i> +91 82081 60883</a>
                    ${doctor.email ? `<a href="mailto:${doctor.email}"><i class="bi bi-envelope" aria-hidden="true"></i> ${doctor.email}</a>` : ''}
                    <a href="https://wa.me/918208160883" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Chat on WhatsApp</a>
                </div>
                <a class="btn-clinic btn-primary-clinic" href="${home ? 'pages/' : ''}book-appointment.html?doctor=${doctor.id}"
                   aria-labelledby="book-${doctor.id} name-${doctor.id}">
                    <i class="bi bi-calendar2-week" aria-hidden="true"></i>
                    <span id="book-${doctor.id}">Schedule Consultation</span>
                </a>`;
            if (doctor.details) {
                const list = document.createElement('dl');
                list.className = 'doctor-details';
                for (const [label, value] of doctor.details) {
                    const term = document.createElement('dt');
                    const description = document.createElement('dd');
                    term.textContent = label;
                    description.textContent = value;
                    list.append(term, description);
                }
                card.querySelector('.doctor-contact').before(list);
            }
            profiles.append(card);
        }
        if (options) {
            const label = document.createElement('label');
            label.innerHTML = '<input type="radio" name="doctor" required><span></span>';
            const input = label.querySelector('input');
            input.value = doctor.id;
            input.defaultChecked = doctor.id === selected;
            label.querySelector('span').textContent = doctor.name;
            options.append(label);
        }
    }
})();

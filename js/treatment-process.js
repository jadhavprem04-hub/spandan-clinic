const treatmentGuides = {
    'hair': {
        title: 'Hair treatment',
        image: 'Hair treatment steps.png',
        summary: 'Dr. Jadhav considers diet, stress and overall health when planning care for hair loss, thinning, dandruff or scalp concerns.'
    },
    'respiratory': {
        title: 'Respiratory issues',
        image: 'Respiratory issues.png',
        summary: 'For recurring coughs, colds, sinus or breathing concerns, Dr. Jadhav reviews your symptoms, environmental triggers and health history.'
    },
    'hormonal': {
        title: 'Hormonal concerns',
        image: 'Hormonal concerns.png',
        summary: 'Discuss irregular periods, PCOS or thyroid symptoms alongside your daily routine and overall health.'
    },
    'joint-pain': {
        title: 'Joint pain',
        image: 'Joint pain.png',
        summary: 'Dr. Jadhav reviews your medical history and how joint pain, stiffness or muscle discomfort affects daily movement.'
    },
    'migraines': {
        title: 'Migraines',
        image: 'Migraines.png',
        summary: 'Discuss when headaches occur, what may trigger them and how sleep, stress and your health history fit the pattern.'
    },
    'anxiety': {
        title: 'Anxiety & stress',
        image: 'Anxiety & stress.png',
        summary: 'In a confidential consultation, discuss how anxiety, stress and sleep difficulties affect your emotional and physical well-being.'
    },
    'digestive': {
        title: 'Digestive issues',
        image: 'Digestive issues.png',
        summary: 'Review your diet and daily habits alongside acidity, bloating, constipation, indigestion or changes in bowel habits.'
    },
    'skin': {
        title: 'Skin disorders',
        image: 'Skin disorders.png',
        summary: 'For acne, eczema, psoriasis, itching or recurring rashes, Dr. Jadhav reviews triggers, daily habits and medical history.'
    },
    'allergies': {
        title: 'Allergies',
        image: 'Allergies.png',
        summary: 'Discuss seasonal allergies, sneezing, nasal irritation or skin reactions and when they occur at home or outdoors.'
    }
};

(() => {
    const key = new URLSearchParams(location.search).get('treatment');
    if (!Object.hasOwn(treatmentGuides, key)) return;

    const guide = treatmentGuides[key];
    const section = document.querySelector('#guide');
    const image = section.querySelector('img');
    image.src = '../assets/images/treatments/' + encodeURIComponent(guide.image) + '?v=20261226';
    section.querySelector('.guide-image').href = image.src;
    section.querySelector('h1').textContent = guide.title;
    section.querySelector('figcaption').textContent = guide.summary;
    document.title = guide.title + ' | Treatment Process | Spandan Clinic';
    document.querySelector('#general-process').hidden = true;
    section.hidden = false;
})();

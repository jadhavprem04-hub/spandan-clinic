document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-collapse a.nav-link');

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (navbar?.classList.contains('show')) {
                bootstrap.Collapse.getOrCreateInstance(navbar).hide();
            }
        });
    });

    const year = document.querySelector('[data-current-year]');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const header = document.querySelector('.site-header');
    const setHeaderState = () => {
        header?.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    window.addEventListener('scroll', setHeaderState, { passive: true });
    setHeaderState();
});

const reviews = document.querySelector('#reviews');
if (reviews) {
    const controls = document.querySelector('.review-controls');
    const [previous, next] = controls.querySelectorAll('button');
    const updateControls = () => {
        const end = reviews.scrollWidth - reviews.clientWidth;
        controls.hidden = end <= 1;
        previous.disabled = reviews.scrollLeft <= 1;
        next.disabled = reviews.scrollLeft >= end - 1;
    };

    const move = direction => {
        const [first, second] = reviews.children;
        reviews.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
    };
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    reviews.addEventListener('scroll', updateControls, { passive: true });
    window.addEventListener('resize', updateControls);
    updateControls();
}

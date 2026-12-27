const languagePicker = document.querySelector('#language');

function translate(text) {
    const index = ['mr', 'hi'].indexOf(document.documentElement.lang);
    return translations[text]?.[index] ?? text;
}

(() => {
    const title = document.title;
    const texts = [];
    const attrs = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest('script, noscript, select, #status')) continue;
        const key = node.data.trim();
        if (translations[key]) texts.push({ node, key, original: node.data });
    }
    for (const name of ['placeholder', 'aria-label', 'alt']) {
        for (const element of document.querySelectorAll('[' + name + ']')) {
            const key = element.getAttribute(name);
            if (translations[key] || key.startsWith('Book appointment for ')) {
                attrs.push({ element, name, key });
            }
        }
    }

    function apply(language) {
        const lang = ['en', 'mr', 'hi'].includes(language) ? language : 'en';
        document.documentElement.lang = languagePicker.value = lang;
        document.title = title.split(' | ').map(translate).join(' | ');
        for (const { node, key, original } of texts) {
            node.data = original.replace(key, translate(key));
        }
        for (const { element, name, key } of attrs) {
            const value = lang !== 'en' && key.startsWith('Book appointment for ')
                ? translate(key.slice('Book appointment for '.length)) + ' — ' + translate('Book appointment')
                : translate(key);
            element.setAttribute(name, value);
        }
        // File previews may use separate storage for each HTML file.
        if (location.protocol === 'file:') {
            for (const link of document.querySelectorAll('a[href*=".html"]')) {
                const url = new URL(link.href);
                url.searchParams.set('lang', lang);
                link.href = url.href;
            }
        }
        document.dispatchEvent(new Event('clinic-language'));
    }

    let initial = new URLSearchParams(location.search).get('lang');
    try { initial ||= localStorage.getItem('clinic-language'); } catch {}
    apply(initial);
    languagePicker.addEventListener('change', () => {
        apply(languagePicker.value);
        try { localStorage.setItem('clinic-language', languagePicker.value); } catch {}
    });
})();

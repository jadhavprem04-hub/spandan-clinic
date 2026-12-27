(() => {
    const root = document.documentElement;
    const system = matchMedia('(prefers-color-scheme: dark)');
    const key = 'clinic-theme';
    const preview = location.protocol === 'file:';
    let choice = preview && new URLSearchParams(location.search).get('theme');
    try { choice ||= localStorage.getItem(key); } catch {}
    if (!['light', 'dark'].includes(choice)) choice = null;

    function apply() {
        const theme = choice || (system.matches ? 'dark' : 'light');
        root.dataset.bsTheme = theme;
        document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101d19' : '#245C4A';
        const button = document.querySelector('#theme-toggle');
        if (!button) return;
        button.setAttribute('aria-pressed', String(theme === 'dark'));
        if (preview && choice) {
            for (const link of document.querySelectorAll('a[href*=".html"]')) {
                const url = new URL(link.href);
                url.searchParams.set('theme', choice);
                link.href = url.href;
            }
        }
    }

    apply();
    system.addEventListener('change', apply);
    document.addEventListener('DOMContentLoaded', () => {
        apply();
        document.querySelector('#theme-toggle').addEventListener('click', () => {
            choice = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(key, choice); } catch {}
            apply();
        });
    });
})();

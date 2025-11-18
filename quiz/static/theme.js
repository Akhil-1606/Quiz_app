document.addEventListener('DOMContentLoaded', () => {
    const themeSwitch = document.getElementById('themeSwitch');

    if (localStorage.getItem('darkMode') === 'true') {
        themeSwitch.checked = true;
        document.body.classList.add('dark-mode');
    }

    themeSwitch.addEventListener('change', () => {
        document.body.classList.toggle('dark-mode', themeSwitch.checked);
        localStorage.setItem('darkMode', themeSwitch.checked);
    });
});

// Theme (dark by default, remembered per browser) and the BibTeX copy button.
const root = document.documentElement;
root.dataset.theme = localStorage.getItem('theme') || 'dark';
const toggleTheme = () => localStorage.setItem('theme', root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark');
const copyNext = b => navigator.clipboard.writeText(b.nextElementSibling.textContent).then(() => b.textContent = 'Copied');

const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'profile-theme';
let chosenTheme;

try {
  chosenTheme = localStorage.getItem(themeKey);
} catch {
  // The toggle still works when storage is unavailable.
}

const getTheme = () => {
  if (chosenTheme === 'light' || chosenTheme === 'dark') return chosenTheme;
  return themeQuery.matches ? 'dark' : 'light';
};

document.documentElement.dataset.theme = getTheme();

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');

  const applyTheme = () => {
    const theme = getTheme();
    document.documentElement.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
  };

  toggle.addEventListener('click', () => {
    chosenTheme = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme();
    try {
      localStorage.setItem(themeKey, chosenTheme);
    } catch {
      // Keep the selected theme for the current page.
    }
  });

  themeQuery.addEventListener('change', applyTheme);
  applyTheme();
  toggle.hidden = false;
});

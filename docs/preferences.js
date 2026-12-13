(() => {
  let saved = {};
  try {
    const value = JSON.parse(localStorage.getItem('den9911:portfolio'));
    if (value && typeof value === 'object' && !Array.isArray(value)) saved = value;
  } catch {}
  const supported = ['en', 'ru'];
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  const browserLanguage = preferred.map(value => String(value).toLowerCase().split(/[-_]/)[0])
    .find(value => supported.includes(value));
  const language = supported.includes(saved.language) ? saved.language : browserLanguage ?? 'en';
  const theme = ['dark', 'light'].includes(saved.theme)
    ? saved.theme
    : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = language;
  document.documentElement.style.colorScheme = theme;
})();

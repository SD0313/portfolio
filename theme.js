(function () {
  const html = document.documentElement;
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;

  if (isDark) html.classList.add('dark');

  document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('themeToggle');
    const icon = document.getElementById('toggleIcon');

    function update() {
      const dark = html.classList.contains('dark');
      icon.textContent = dark ? '🌙' : '☀️';
    }

    update();

    btn.addEventListener('click', function () {
      html.classList.toggle('dark');
      localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
      update();
    });
  });
})();

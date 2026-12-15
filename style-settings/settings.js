// THEME PRESETS
const themePresets = {
  dark:     { bg: '#1a1a1a', text: '#ffffff', link: '#66b2ff' },
  amoled:   { bg: '#000000', text: '#f2f2f2', link: '#66b2ff' },
  light:    { bg: '#ffffff', text: '#1a1a1a', link: '#0056b3' },
  lightish: { bg: '#f4f1ea', text: '#2b2824', link: '#1d5fa7' },
  purp:     { bg: '#160f24', text: '#f3e8ff', link: '#c084fc' },
  pink:     { bg: '#240f1b', text: '#fce7f3', link: '#f472b6' }
};

function applyCustomColors(bg, text, link) {
  document.documentElement.style.setProperty('--back-color', bg);
  document.documentElement.style.setProperty('--text-color', text);
  document.documentElement.style.setProperty('--link-color', link);
}

function unapplyCustomColors() {
  document.documentElement.style.removeProperty('--back-color');
  document.documentElement.style.removeProperty('--text-color');
  document.documentElement.style.removeProperty('--link-color');
}

// 1. APPLY SAVED CUSTOM COLORS IMMEDIATELY IF 'color-custom' IS ACTIVE (ZERO FLASH)
const savedColor = localStorage.getItem('efs-color-theme');
const savedBg    = localStorage.getItem('efs-custom-bg');
const savedText  = localStorage.getItem('efs-custom-text');
const savedLink  = localStorage.getItem('efs-custom-link');

if (savedColor === 'color-custom' && savedBg && savedText && savedLink) {
  applyCustomColors(savedBg, savedText, savedLink);
}

// 2. WIRE UP CONTROLS ONCE DOM IS READY
document.addEventListener('DOMContentLoaded', () => {
  const savedSize   = localStorage.getItem('efs-text-size');
  const customWrap  = document.getElementById('custom-theme-option');
  const customRadio = document.getElementById('color-custom');

  // Show the 'Custom' radio if the user has saved custom colors
  if (customWrap && savedBg && savedText && savedLink) {
    customWrap.hidden = false;
  }

  if (savedSize && document.getElementById(savedSize)) {
    document.getElementById(savedSize).checked = true;
  }

  if (savedColor && document.getElementById(savedColor)) {
    document.getElementById(savedColor).checked = true;
  }

  document.querySelectorAll('input[name="text-size"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      localStorage.setItem('efs-text-size', radio.id);
    });
  });

  // Handle Dark / Light / Automatic / Custom radios
  document.querySelectorAll('input[name="color-theme"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      localStorage.setItem('efs-color-theme', radio.id);

      if (radio.id === 'color-custom') {
        const bg   = localStorage.getItem('efs-custom-bg')   || '#1a1a1a';
        const text = localStorage.getItem('efs-custom-text') || '#ffffff';
        const link = localStorage.getItem('efs-custom-link') || '#66b2ff';
        applyCustomColors(bg, text, link);
      } else {
        unapplyCustomColors();
      }
    });
  });

  // Settings page controls (runs only when on settings.html)
  const pickBg   = document.getElementById('pick-bg');
  const pickText = document.getElementById('pick-text');
  const pickLink = document.getElementById('pick-link');

  if (pickBg && savedBg)     pickBg.value = savedBg;
  if (pickText && savedText) pickText.value = savedText;
  if (pickLink && savedLink) pickLink.value = savedLink;

  function activateCustomOption(bg, text, link) {
    applyCustomColors(bg, text, link);
    localStorage.setItem('efs-custom-bg', bg);
    localStorage.setItem('efs-custom-text', text);
    localStorage.setItem('efs-custom-link', link);
    localStorage.setItem('efs-color-theme', 'color-custom');

    if (customWrap)  customWrap.hidden = false;
    if (customRadio) customRadio.checked = true;
  }

  document.querySelectorAll('button[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = themePresets[btn.dataset.preset];
      if (!p) return;

      activateCustomOption(p.bg, p.text, p.link);
      if (pickBg)   pickBg.value = p.bg;
      if (pickText) pickText.value = p.text;
      if (pickLink) pickLink.value = p.link;
    });
  });

  [pickBg, pickText, pickLink].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      activateCustomOption(pickBg.value, pickText.value, pickLink.value);
    });
  });

  const resetBtn = document.getElementById('reset-colors');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      unapplyCustomColors();
      localStorage.removeItem('efs-custom-bg');
      localStorage.removeItem('efs-custom-text');
      localStorage.removeItem('efs-custom-link');
      localStorage.setItem('efs-color-theme', 'color-auto');

      if (customWrap) customWrap.hidden = true;
      const autoRadio = document.getElementById('color-auto');
      if (autoRadio) autoRadio.checked = true;
      if (pickBg)   pickBg.value = '#1a1a1a';
      if (pickText) pickText.value = '#ffffff';
      if (pickLink) pickLink.value = '#66b2ff';
    });
  }

  // Author comments toggle
  const savedComments  = localStorage.getItem('efs-show-comments');
  const commentsToggle = document.getElementById('show-comments');

  if (commentsToggle) {
    if (savedComments === 'true') commentsToggle.checked = true;
    commentsToggle.addEventListener('change', () => {
      localStorage.setItem('efs-show-comments', commentsToggle.checked);
    });
  }

  // Random stripe color for joint comments
  const jointPalette = ['#10b981', '#f59e0b', '#06b6d4', '#f97316', '#84cc16', '#14b8a6'];
  document.querySelectorAll('.author-comment.joint').forEach((comment) => {
    const randomColor = jointPalette[Math.floor(Math.random() * jointPalette.length)];
    comment.style.setProperty('--stripe-color', randomColor);
  });

  // Dropdown states
  document.querySelectorAll('.right-box details[data-category]').forEach((details) => {
    const key = 'wiki-cat-' + details.dataset.category;
    const savedState = localStorage.getItem(key);

    if (savedState === 'open') details.open = true;
    else if (savedState === 'closed') details.open = false;

    details.addEventListener('toggle', () => {
      localStorage.setItem(key, details.open ? 'open' : 'closed');
    });
  });
});

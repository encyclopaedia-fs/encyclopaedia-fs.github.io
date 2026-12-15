// THEME PRESETS
const themePresets = {
  dark:     { bg: '#1a1a1a', text: '#ffffff', link: '#66b2ff', label: 'Dark' },
  amoled:   { bg: '#000000', text: '#f2f2f2', link: '#66b2ff', label: 'AMOLED Dark' },
  light:    { bg: '#ffffff', text: '#1a1a1a', link: '#0056b3', label: 'Light' },
  lightish: { bg: '#f4f1ea', text: '#2b2824', link: '#1d5fa7', label: 'Light-ish' },
  purple:     { bg: '#000000', text: '#f3e8ff', link: '#c084fc', label: 'Purple' },
  pink:     { bg: '#000000', text: '#fce7f3', link: '#f472b6', label: 'Pink' }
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
const savedLabel = localStorage.getItem('efs-custom-label');

if (savedColor === 'color-custom' && savedBg && savedText && savedLink) {
  applyCustomColors(savedBg, savedText, savedLink);
}

// 2. WIRE UP CONTROLS ONCE DOM IS READY
document.addEventListener('DOMContentLoaded', () => {
  const savedSize   = localStorage.getItem('efs-text-size');
  const customWrap  = document.getElementById('custom-theme-option');
  const customRadio = document.getElementById('color-custom');
  const customLabel = document.querySelector('label[for="color-custom"]');

  // Show and rename the extra radio option if the user has saved a custom preset
  if (customWrap && savedBg && savedText && savedLink) {
    customWrap.hidden = false;
    if (customLabel && savedLabel) {
      customLabel.textContent = savedLabel;
    }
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

  // Handle Dark / Light / Automatic / Custom Preset radios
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

  // Palette cards on settings.html
  document.querySelectorAll('button[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset;
      const p   = themePresets[key];
      if (!p) return;

      // If Dark or Light card is clicked, select the built-in sidebar radio directly
      if (key === 'dark' || key === 'light') {
        unapplyCustomColors();
        const targetId = key === 'dark' ? 'color-dark' : 'color-light';
        localStorage.setItem('efs-color-theme', targetId);
        const targetRadio = document.getElementById(targetId);
        if (targetRadio) targetRadio.checked = true;
        return;
      }

      // Otherwise apply custom preset, unhide the 4th radio, and rename its label
      const label = btn.dataset.label || p.label;
      applyCustomColors(p.bg, p.text, p.link);
      localStorage.setItem('efs-custom-bg', p.bg);
      localStorage.setItem('efs-custom-text', p.text);
      localStorage.setItem('efs-custom-link', p.link);
      localStorage.setItem('efs-custom-label', label);
      localStorage.setItem('efs-color-theme', 'color-custom');

      if (customWrap)  customWrap.hidden = false;
      if (customLabel) customLabel.textContent = label;
      if (customRadio) customRadio.checked = true;
    });
  });

  // Reset button clears custom preset and hides the extra radio again
  const resetBtn = document.getElementById('reset-colors');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      unapplyCustomColors();
      localStorage.removeItem('efs-custom-bg');
      localStorage.removeItem('efs-custom-text');
      localStorage.removeItem('efs-custom-link');
      localStorage.removeItem('efs-custom-label');
      localStorage.setItem('efs-color-theme', 'color-auto');

      if (customWrap)  customWrap.hidden = true;
      if (customLabel) customLabel.textContent = 'Custom';
      const autoRadio = document.getElementById('color-auto');
      if (autoRadio) autoRadio.checked = true;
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

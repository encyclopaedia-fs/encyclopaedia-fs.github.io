---
---
// THEME PRESETS (AUTO-GENERATED FROM _data/themes.yml)
const themePresets = {
{% for t in site.data.themes %}
  "{{ t.id }}": {
    bg: "{{ t.bg }}",
    text: "{{ t.text }}",
    link: "{{ t.link }}",
    heading: "{{ t.heading }}",
    border: "{{ t.border }}",
    surface: "{{ t.surface }}",
    label: "{{ t.label }}"{% if t.builtin %},
    builtin: "{{ t.builtin }}"{% endif %}
  }{% unless forloop.last %},{% endunless %}
{% endfor %}
};

function applyCustomColors(p) {
  document.documentElement.style.setProperty('--back-color', p.bg);
  document.documentElement.style.setProperty('--text-color', p.text);
  document.documentElement.style.setProperty('--link-color', p.link);
  document.documentElement.style.setProperty('--heading-color', p.heading);
  document.documentElement.style.setProperty('--border-color', p.border);
  document.documentElement.style.setProperty('--surface-color', p.surface);
}

function unapplyCustomColors() {
  ['--back-color', '--text-color', '--link-color', '--heading-color', '--border-color', '--surface-color']
    .forEach((v) => document.documentElement.style.removeProperty(v));
}

// 1. APPLY SAVED CUSTOM PRESET IMMEDIATELY IF 'color-custom' IS ACTIVE (ZERO FLASH)
const savedColor  = localStorage.getItem('efs-color-theme');
const savedPreset = localStorage.getItem('efs-custom-preset');

if (savedColor === 'color-custom' && savedPreset && themePresets[savedPreset]) {
  applyCustomColors(themePresets[savedPreset]);
}

// 2. WIRE UP CONTROLS ONCE DOM IS READY
document.addEventListener('DOMContentLoaded', () => {
  const savedSize   = localStorage.getItem('efs-text-size');
  const customWrap  = document.getElementById('custom-theme-option');
  const customRadio = document.getElementById('color-custom');
  const customLabel = document.querySelector('label[for="color-custom"]');

  if (customWrap && savedPreset && themePresets[savedPreset]) {
    customWrap.hidden = false;
    if (customLabel) customLabel.textContent = themePresets[savedPreset].label;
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

  document.querySelectorAll('input[name="color-theme"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      localStorage.setItem('efs-color-theme', radio.id);
      const activePreset = localStorage.getItem('efs-custom-preset');

      if (radio.id === 'color-custom' && activePreset && themePresets[activePreset]) {
        applyCustomColors(themePresets[activePreset]);
      } else {
        unapplyCustomColors();
      }
    });
  });

  document.querySelectorAll('button[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset;
      const p   = themePresets[key];
      if (!p) return;

      if (p.builtin) {
        unapplyCustomColors();
        localStorage.setItem('efs-color-theme', p.builtin);
        const targetRadio = document.getElementById(p.builtin);
        if (targetRadio) targetRadio.checked = true;
        return;
      }

      applyCustomColors(p);
      localStorage.setItem('efs-custom-preset', key);
      localStorage.setItem('efs-color-theme', 'color-custom');

      if (customWrap)  customWrap.hidden = false;
      if (customLabel) customLabel.textContent = p.label;
      if (customRadio) customRadio.checked = true;
    });
  });

  const resetBtn = document.getElementById('reset-colors');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      unapplyCustomColors();
      localStorage.removeItem('efs-custom-preset');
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

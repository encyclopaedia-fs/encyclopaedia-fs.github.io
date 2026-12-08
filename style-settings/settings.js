const savedSize = localStorage.getItem('efs-text-size');
const savedColor = localStorage.getItem('efs-color-theme');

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
  });
});

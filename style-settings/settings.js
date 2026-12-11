//SCRIPT UPDATES STORED SETTINGS CLIENT SIDE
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

//SCRIPT UPDATES STORED DROP DOWN STATES CLIENT SIDE
document.querySelectorAll('.right-box details[data-category]').forEach((details) => {
  const key = 'wiki-cat-' + details.dataset.category;

  if (localStorage.getItem(key) === 'open') {
    details.open = true;
  }

  details.addEventListener('toggle', () => {
    if (details.open) {
      localStorage.setItem(key, 'open');
    } else {
      localStorage.removeItem(key);
    }
  });
});

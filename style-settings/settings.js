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
  const savedState = localStorage.getItem(key);

  if (savedState === 'open') {
    details.open = true;
  } else if (savedState === 'closed') {
    details.open = false;
  }

  details.addEventListener('toggle', () => {
    localStorage.setItem(key, details.open ? 'open' : 'closed');
  });
});

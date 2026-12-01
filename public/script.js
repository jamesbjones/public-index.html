let data = {};

const nameInput = document.getElementById('name');
const result = document.getElementById('result');

document.getElementById('save-btn').addEventListener('click', function() {
  data.name = nameInput.value.trim();
  result.textContent = data.name ? `Name: ${data.name}` : '';

  try {
    if (data.name) {
      localStorage.setItem('savedName', data.name);
    } else {
      localStorage.removeItem('savedName');
    }
  } catch {
    // Saving to storage is optional; the current page still works without it.
  }
});

document.getElementById('clear-btn').addEventListener('click', function() {
  data = {};
  nameInput.value = '';
  result.textContent = '';

  try {
    localStorage.removeItem('savedName');
  } catch {
    // Clearing the page still works if storage is unavailable.
  }
});

try {
  data.name = localStorage.getItem('savedName') || '';
  nameInput.value = data.name;
  if (data.name) {
    result.textContent = `Name: ${data.name}`;
  }
} catch {
  // The app still works for the current page if storage is unavailable.
}

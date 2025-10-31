const roleSelect = document.getElementById('role');
const staffFields = document.querySelector('.staff-fields');

roleSelect.addEventListener('change', () => {
  staffFields.classList.add('hidden');
  if (roleSelect.value === 'Teacher' || roleSelect.value === 'Admin') {
    staffFields.classList.remove('hidden');
  }
});

document.addEventListener('DOMContentLoaded', () => {

  const API = 'http://localhost:3000/employees';


  let deleteEmployeeId = null;
  const params = new URLSearchParams(window.location.search);
  const empId = params.get('id');

  if (!empId) {
    alert('No employee selected');
    window.location.href = 'index.html';
    return;
  }

  fetch(`${API}/${empId}`)
    .then(res => {
      if (!res.ok) throw new Error('Employee not found');
      return res.json();
    })
    .then(emp => {

      document.getElementById('empName').textContent =
        ` ${emp.firstname} ${emp.lastname}`;

      document.getElementById('empEmail').textContent = emp.email || '-';
      document.getElementById('empGender').textContent = emp.gender || '-';
      document.getElementById('empDob').textContent = emp.dob || '-';
      document.getElementById('empPhone').textContent = emp.phone || '-';
      document.getElementById('empQualification').textContent = emp.qualification || '-';
      document.getElementById('empAddress').textContent = emp.address || '-';
      document.getElementById('viewUsername').textContent = emp.username || '-';

      if (emp.dob) {
        const dob = new Date(emp.dob);
        const age = new Date().getFullYear() - dob.getFullYear();
        document.getElementById('empAge').textContent = age;
      } else {
        document.getElementById('empAge').textContent = '-';
      }
    })
    .catch(err => {
      console.error(err);
      alert('Employee not found');
      window.location.href = 'index.html';
    });

});

const editBtn = document.getElementById('editDetailsBtn');
console.log('editDetailsBtn:', editBtn);


if (editBtn) {
  editBtn.addEventListener('click', (e) => {
    e.preventDefault();

    console.log('EDIT BUTTON CLICKED');

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
      alert('Missing employee ID');
      return;
    }

    window.location.href = `index.html?edit=${id}`;
  });

}
const deleteBtn = document.getElementById('delBtn');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

if (deleteBtn) {
  deleteBtn.addEventListener('click', () => {
    const params = new URLSearchParams(window.location.search);
    deleteEmployeeId = params.get('id');

    if (!deleteEmployeeId) {
      alert('Missing employee ID');
      return;
    }

    const modal = new bootstrap.Modal(
      document.getElementById('deleteModal')
    );
    modal.show();
  });
}

if (confirmDeleteBtn) {
  confirmDeleteBtn.addEventListener('click', async () => {
    if (!deleteEmployeeId) return;

    try {
      const res = await fetch(
        `http://localhost:3000/employees/${deleteEmployeeId}`,
        { method: 'DELETE' }
      );

      if (!res.ok) throw new Error('Delete failed');

      bootstrap.Modal
        .getInstance(document.getElementById('deleteModal'))
        .hide();

      window.location.href = 'index.html';

    } catch (err) {
      console.error(err);
      alert('Failed to delete employee');
    }
  });
}
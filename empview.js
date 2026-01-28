document.addEventListener('DOMContentLoaded', () => {

  const API = 'http://localhost:3000/employees';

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
        `${emp.salutation || ''} ${emp.firstname} ${emp.lastname}`;

      document.getElementById('empEmail').textContent = emp.email || '-';
      document.getElementById('empGender').textContent = emp.gender || '-';
      document.getElementById('empDob').textContent = emp.dob || '-';
      document.getElementById('empPhone').textContent = emp.phone || '-';
      document.getElementById('empQualification').textContent = emp.qualification || '-';
      document.getElementById('empAddress').textContent = emp.address || '-';
      document.getElementById('empUsername').textContent = emp.username || '-';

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

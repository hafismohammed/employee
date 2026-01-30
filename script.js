
const API = 'http://localhost:3000/employees'
let deleteEmployeeId = null;
let allEmployees = [];
let rowsToShow = 10;
let currentPage = 1;


const imageInput = document.getElementById('employeeImage');
const imagePreview = document.getElementById('imagePreview');
let imageBase64 = null;

imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    alert('Only PNG or JPEG allowed');
    imageInput.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    imageBase64 = reader.result;     
   imagePreview.src = reader.result;
  };
  reader.readAsDataURL(file);
});


function closeAllMenus() {
  document.querySelectorAll('.menu').forEach(menu => {
    menu.classList.add('d-none');
  });
}

function openDeleteConfirm(id) {
  deleteEmployeeId = id;

  const modalEl = document.getElementById('deleteModal');
  const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
  modal.show();
}
function fillEditModal(emp) {
  document.getElementById('editId').value = emp.id;
  document.getElementById('edit_sal').value = emp.salutation || '';
  document.getElementById('editFirstname').value = emp.firstname || '';
  document.getElementById('editLastname').value = emp.lastname || '';
  document.getElementById('editEmail').value = emp.email || '';
  document.getElementById('editPhone').value = emp.phone || '';
  document.getElementById('editDob').value = emp.dob || '';
  document.getElementById('editQualification').value = emp.qualification || '';
  document.getElementById('editAddress').value = emp.address || '';
  document.getElementById('editCountry').value = emp.country || '';
  document.getElementById('editState').value = emp.state || '';
  document.getElementById('editCity').value = emp.city || '';
  document.getElementById('editZip').value = emp.zip || '';

  document.querySelectorAll('input[name="edit_gender"]').forEach(radio => {
    radio.checked = radio.value === emp.gender;
  });
  const preview = document.getElementById('editProfilePreview');
  preview.src = emp.image || 'm1.png';
  editedImageBase64 = null;
}


document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('confirmDeleteBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    if (!deleteEmployeeId) return;

    try {
      const res = await fetch(`${API}/${deleteEmployeeId}`, {
        method: 'DELETE'
      });

      if (!res.ok) throw new Error('Delete failed');

      loadEmployees();

      bootstrap.Modal
        .getInstance(document.getElementById('deleteModal'))
        .hide();

      deleteEmployeeId = null;
    } catch (err) {
      console.error(err);
      alert('Failed to delete employee');
    }
  });
});


function showError(field, message) {
  const err = 
  document.querySelector(`.error[data-for="${field}"]`);
  if(err){
    err.textContent=message;
    err.classList.remove('d-none');
  }
}
function hideError(field){
  const err= 
  document.querySelector(`.error[data-for="${field}"]`);
  if(err) err.classList.add('d-none');
}

const tbody = document.getElementById("tbody")

   let salutation = document.getElementById("sal");
   let firstname = document.getElementById("firstname");
   let lastname = document.getElementById("lastname");
   let email = document.getElementById("email")
   let mobilenumber = document.getElementById("phone")
   let dob = document.getElementById("dob")
   let genderRadio = document.getElementsByName('gender')
   let qualification = document.getElementById("qualification")
   let address = document.getElementById("address")
   let username = document.getElementById("username")
   let password = document.getElementById("password")
   let country = document.getElementById("country")
   let state = document.getElementById("state")
   let city = document.getElementById("city")
   let zip = document.getElementById("zip")

  const fieldOrder = [
    'sal',
    'firstname',
    'lastname',
    'email',
    'phone',
    'dob',
    'qualification',
    'address',
    'username',
    'password',
    'country',
    'state',
    'city',
    'zip'
  ]

   function getSelectedGender(){
    for (const r of genderRadio){
      if(r.checked) return r.value
    }
    return'';
   }

function makeRow(emp,idx){
  const tr = document.createElement('tr');
  tr.innerHTML = `
  <td data-label="Sl.no">#${String(idx + 1).padStart(2,'0')}</td>
  <td data-label="Name" class="tabimg"><img
   src="${emp.image || 'm1.png' }"
   alt = "Profile" width = "30" height = "30" > ${emp.firstname} ${emp.lastname} </td>
  <td data-label="Email">${emp.email || ''}</td>
    <td data-label="Phone">${emp.phone || ''}</td>
      <td data-label="Gender">${emp.gender || ''}</td>
        <td data-label="DOB">${emp.dob || ''}</td>
          <td data-label="Country">${emp.country || ''}</td>
    <td data-label="Actions">
      <div class="more">
        <button type="button" class="more-btn">⋯</button>
        <div class="menu d-none">
          <button class="menu-item view" data-id = "${emp.id}"><i class="fa-solid fa-eye"></i> View Details</button>
          <button class="menu-item edit" data-id = "${emp.id}"><i class="fa-solid fa-pen"></i> Edit</button>
          <button class="menu-item delete" data-id = "${emp.id}"><i class="fa-solid fa-trash"></i> Delete</button>
        </div>
      </div>
    </td>
         ` ;
return tr;
}
async function loadEmployees() {
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error('Fetch failed');

    allEmployees = await res.json();
    currentPage = 1;
    renderTable();

  } catch (err) {
    console.error(err);
    tbody.innerHTML = `<tr><td colspan="7">Could not load employees</td></tr>`;
  }
}

function renderTable() {
  tbody.innerHTML = '';

  const start = (currentPage - 1) * rowsToShow;
  const end = start + rowsToShow;

  const pageData = allEmployees.slice(start, end);

  pageData.forEach((emp, i) => {
    tbody.appendChild(makeRow(emp, start + i));
  });

  renderPagination();
}

function renderPagination() {
  const pagination = document.getElementById('pagination');
  pagination.innerHTML = '';

  const totalPages = Math.ceil(allEmployees.length / rowsToShow);

  if (totalPages <= 1) return;

  pagination.appendChild(makePageBtn('«', 1));

  pagination.appendChild(makePageBtn('‹', Math.max(1, currentPage - 1)));

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      Math.abs(i - currentPage) <= 1
    ) {
      pagination.appendChild(makePageBtn(i, i, i === currentPage));
    } else if (
      i === currentPage - 2 ||
      i === currentPage + 2
    ) {
      const span = document.createElement('span');
      span.textContent = '...';
      pagination.appendChild(span);
    }
  }

  pagination.appendChild(
    makePageBtn('›', Math.min(totalPages, currentPage + 1))
  );

  
  pagination.appendChild(makePageBtn('»', totalPages));
}

function makePageBtn(label, page, active = false) {
  const btn = document.createElement('button');
  btn.textContent = label;

  if (active) btn.classList.add('active');

  btn.addEventListener('click', () => {
    currentPage = page;
    renderTable();
  });

  return btn;
}




async function addEmployee(ev) {
  ev && ev.preventDefault();

  const newEmp = {
    salutation: salutation.value.trim(),
    firstname: firstname.value.trim(),
    lastname: lastname.value.trim(),
    email: email.value.trim(),
    phone: mobilenumber.value.trim(),
    gender: getSelectedGender().toLowerCase(),
    dob: dob.value,
    qualification: qualification.value.trim(),
    address: address.value.trim(),
    username: username.value.trim(),
    country: country.value.trim(),
    state: state.value.trim(),
    city: city.value.trim(),
    zip: zip.value.trim(),
    image: imageBase64 || 'm1.png'
  };
const requiredFields = [
  { key: 'salutation', value: salutation.value },
  { key: 'firstname', value: firstname.value },
  { key: 'lastname', value: lastname.value },
  { key: 'email', value: email.value },
  { key: 'phone', value: mobilenumber.value },
  { key: 'gender', value: getSelectedGender() },
  { key: 'dob', value: dob.value },
  { key: 'country', value: country.value }
];

let hasError = false;

requiredFields.forEach(f => hideError(f.key));

requiredFields.forEach(f => {
  if (!f.value || (typeof f.value === 'string' && !f.value.trim())) {
    showError(f.key, `* Required ${f.key}`);
    hasError = true;
  }
});

if (hasError) return;


  try {
const res = await fetch(API,{
  method: 'POST',
  headers:
  {'Content-Type':'application/json'},
  body: JSON.stringify(newEmp)
});
if (!res.ok) throw new Error('save failed: ' + res.status);
const saved = await res.json();

const rows = tbody.querySelectorAll('tr').length;
tbody.appendChild(makeRow(saved,rows));

imageBase64 = null;
imageInput.value = '';
if (imagePreview) imagePreview.src = 'm1.png';

salutation.value = '';
firstname.value = '';
lastname.value = '';
email.value = '';
mobilenumber.value = '';
dob.value = '';
qualification.value = '';
address.value = '';
username.value = '';
password.value = '';
state.value = '';
city.value =  '',
zip.value = '';
country.value = '';
const checked = document.querySelector('input[name="gender"]:checked');
if (checked) checked.checked = false;

const modalEl = 
document.getElementById('exampleModal');
if(modalEl){
const modal = 
bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
modal.hide();
}
}

catch(err){
  console.error(err);
  alert('failed to save employee. see console:');
}
}
window.addEventListener('DOMContentLoaded',() => {
  const rowsSelect =
  document.getElementById('rowsPerPage');
  rowsToShow = parseInt(rowsSelect.value,10);
  currentPage = 1;

  rowsSelect.addEventListener('change',(e)=>{
      rowsToShow = parseInt(e.target.value,10);
  currentPage = 1;
  renderTable();
});

const addBtn = document.getElementById('addBtn')
addBtn.addEventListener('click',addEmployee);

loadEmployees();
});

const changeImageBtn = document.getElementById('changeImageBtn');
const editImageInput = document.getElementById('editImageInput');
const editProfilePreview = document.getElementById('editProfilePreview');
let editedImageBase64 = null;

if (changeImageBtn && editImageInput && editProfilePreview) {

  changeImageBtn.addEventListener('click', () => {
    editImageInput.click();
  });

  editImageInput.addEventListener('change', () => {
    const file = editImageInput.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Only PNG or JPEG allowed');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      editedImageBase64 = reader.result;
      editProfilePreview.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

}
  fieldOrder.forEach((id, index)=> {
    const el = document.getElementById(id);
    if(!el) return;

    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();

        const nextId = fieldOrder[index + 1];
        if (nextId) {
          const nextEl = 
          document.getElementById(nextId);
          if (nextEl) nextEl.focus();
        }
      }
    })
  })


document.addEventListener('click', async (e) => {
  const moreBtn = e.target.closest('.more-btn');
  const menuItem = e.target.closest('.menu-item');

  if (moreBtn) {
    const menu = moreBtn.closest('.more').querySelector('.menu');

    document.querySelectorAll('.menu')
      .forEach(m => m !== menu && m.classList.add('d-none'));

    menu.classList.toggle('d-none');
    return;
  }

  if (menuItem?.classList.contains('view')) {
    const id = menuItem.dataset.id;
    window.location.href = `empview.html?id=${id}`;
    return;
  }

  if (menuItem?.classList.contains('edit')) {
    const id = menuItem.dataset.id;
    const res = await fetch(`${API}/${id}`);
    const emp = await res.json();
    document.getElementById('editId').value = emp.id;

    fillEditModal(emp);
    new bootstrap.Modal(document.getElementById('editModal')).show();
    return;
  }

  if (menuItem?.classList.contains('delete')) {
    openDeleteConfirm(menuItem.dataset.id);
    return;
  }

  if (
    !e.target.closest('.more') &&
    !e.target.closest('.menu') &&
    !e.target.closest('.more-btn')
  ) {
    closeAllMenus();
  }
});

document.getElementById('saveEditBtn').addEventListener('click', async () => {
try{
  const id = document.getElementById('editId').value;
  if (!id) {
    alert('Missing employee ID');
    return;
  }

  const updatedEmp = {
    salutation: document.getElementById('edit_sal').value.trim(),
    firstname: document.getElementById('editFirstname').value.trim(),
    lastname: document.getElementById('editLastname').value.trim(),
    email: document.getElementById('editEmail').value.trim(),
    phone: document.getElementById('editPhone').value.trim(),
    dob: document.getElementById('editDob').value,
    qualification: document.getElementById('editQualification').value.trim(),
    address: document.getElementById('editAddress').value.trim(),
    country: document.getElementById('editCountry').value.trim(),
    state: document.getElementById('editState').value.trim(),
    city: document.getElementById('editCity').value.trim(),
    zip: document.getElementById('editZip').value.trim(),
    gender: document.querySelector('input[name="edit_gender"]:checked')?.value ,
    image: editedImageBase64 || editProfilePreview.src
    
  };

  const res = await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedEmp)
  });

  if (!res.ok) throw new Error('update failed');

  const modalEl = document.getElementById('editModal');
const modal =
  bootstrap.Modal.getInstance(modalEl) ||
  new bootstrap.Modal(modalEl);

modal.hide();

  editedImageBase64 = null;  
    loadEmployees();

}catch (err) {
  console.error('EDIT ERROR:', err);
  alert(err.message);
}
});


const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;

  const query = searchInput.value.trim().toLowerCase();
  if (!query) return;

  const found = allEmployees.find(emp =>
    `${emp.firstname} ${emp.lastname}`.toLowerCase().includes(query) ||
    emp.firstname.toLowerCase().includes(query) ||
    emp.lastname.toLowerCase().includes(query)
  );

  if (found) {
    window.location.href = `empview.html?id=${found.id}`;
  } else {
    alert('Employee not found');
  }
});

const countrySelect = document.getElementById("country");
const stateSelect = document.getElementById("state");

countrySelect.addEventListener("change", () => {
  const selectedCountry = countrySelect.value;

  stateSelect.innerHTML = `<option value="">-select-</option>`;

  if (!stateData[selectedCountry]) return;

  stateData[selectedCountry].forEach(state => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateSelect.appendChild(option);
  });
});

const stateData = {
  India: [
   "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",  "West Bengal",
  "Andaman and Nicobar Islands",  "Chandigarh",  "Dadra and Nagar Haveli and Daman and Diu",  "Delhi",  "Jammu and Kashmir",  "Ladakh", "Lakshadweep","Puducherry"
  ],
  USA: [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia",
    "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
    "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
    "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
    "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"
  ],
  UK: [
    "England","Scotland","Wales","Northern Ireland"
  ],
  UAE: [
    "Abu Dhabi","Dubai","Sharjah","Ajman","Umm Al Quwain","Ras Al Khaimah","Fujairah"
  ],
  France: ["Auvergne-Rhône-Alpes", "Bourgogne-Franche-Comté", "Brittany", "Centre-Val de Loire",
  "Corsica", "Grand Est", "Hauts-de-France","Île-de-France","Normandy",
  "Nouvelle-Aquitaine", "Occitanie", "Pays de la Loire", "Provence-Alpes-Côte d Azur", "Guadeloupe", "Martinique", "French Guiana", "Réunion", "Mayotte"
],
Germany: [
  "Baden-Württemberg", "Bavaria (Bayern)", "Berlin", "Brandenburg", "Bremen","Hamburg",
  "Hesse (Hessen)", "Lower Saxony (Niedersachsen)", "Mecklenburg-Vorpommern", "North Rhine-Westphalia (Nordrhein-Westfalen)",
  "Rhineland-Palatinate (Rheinland-Pfalz)", "Saarland", "Saxony (Sachsen)", "Saxony-Anhalt (Sachsen-Anhalt)", "Schleswig-Holstein", "Thuringia (Thüringen)"
],
Spain: [
  "Andalusia (Andalucía)", "Aragon (Aragón)", "Asturias",
  "Balearic Islands (Islas Baleares)", "Basque Country (País Vasco)", "Canary Islands (Islas Canarias)", "Cantabria",
  "Castile and León (Castilla y León)", "Castile-La Mancha (Castilla-La Mancha)", "Catalonia (Cataluña)","Extremadura",
  "Galicia", "Madrid","Murcia","Navarre (Navarra)", "La Rioja", "Valencia (Comunidad Valenciana)", "Ceuta","Melilla "
],
Canada: [
  "Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia",
  "Ontario", "Prince Edward Island","Quebec", "Saskatchewan",  "Northwest Territories", "Nunavut","Yukon"
]
};


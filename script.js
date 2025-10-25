const openBtn = document.getElementById('openPanelBtn');
const panel = document.getElementById('addUserPanel');
const tableBody = document.getElementById('usersTable').querySelector('tbody');

// Initialize users from localStorage
let users = JSON.parse(localStorage.getItem('users')) || [
    {
        name:"Dave Richards",
        email:"dave@mail.com",
        contact:"+91 9876543210",
        address:"Hyderabad, India",
        qualification:"B.Tech in CSE",
        skills:"HTML, CSS, JavaScript, Python",
        experience:"3",
        company:"ABC Technologies"
    }
];

// Render table
function renderTable() {
    tableBody.innerHTML = '';
    users.forEach((user,index)=>{
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index+1}</td>
            <td><a href="user-details.html" class="text-decoration-none text-dark user-link" data-index="${index}">${user.name}</a></td>
            <td>${user.email}</td>
            <td>
                <i class="bi bi-trash text-danger delete-btn" data-index="${index}"></i>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // User click -> to store selected user
    document.querySelectorAll('.user-link').forEach(link=>{
        link.addEventListener('click',function(){
            const index = this.dataset.index;
            localStorage.setItem('selectedUser', JSON.stringify(users[index]));
        });
    });

    // Delete user
    document.querySelectorAll('.delete-btn').forEach(btn=>{
        btn.addEventListener('click',function(){
            const index = this.dataset.index;
            users.splice(index,1);
            localStorage.setItem('users', JSON.stringify(users));
            renderTable();
        });
    });
}

// Load Add User form into panel
fetch('add-user.html')
    .then(res=>res.text())
    .then(data=>panel.innerHTML = data)
    .then(()=>{
        const closeBtn = document.getElementById('closePanelBtn');
        const form = document.getElementById('addUserForm');

        openBtn.addEventListener('click',()=> panel.classList.add('active'));
        closeBtn.addEventListener('click',()=> panel.classList.remove('active'));

        form.addEventListener('submit',(e)=>{
            e.preventDefault();
            const newUser = {
                name: document.getElementById('userName').value,
                email: document.getElementById('userEmail').value,
                contact: document.getElementById('userContact').value,
                address: document.getElementById('userAddress').value,
                qualification: document.getElementById('userQualification').value,
                skills: document.getElementById('userSkills').value,
                experience: document.getElementById('userExperience').value,
                company: document.getElementById('userCompany').value
            };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            renderTable();

            form.reset();
            panel.classList.remove('active');
        });
    });

// Initial render
renderTable();

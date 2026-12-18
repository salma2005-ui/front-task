const usersContainer = document.getElementById('usersContainer');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('error');
const searchInput = document.getElementById('searchInput');
const reloadBtn = document.getElementById('reloadBtn');
const totalText = document.getElementById('total');

let allUsers = []; 
// Fetch users using async/await
async function fetchUsers() {
  loading.classList.remove('hidden');
  errorMsg.classList.add('hidden');
  usersContainer.innerHTML = '';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }

    const users = await response.json();
    allUsers = users;
    displayUsers(users);

  } catch (error) {
    errorMsg.textContent = 'Failed to load users. Please check your internet and try again ❌';
    errorMsg.classList.remove('hidden');
    console.error(error);
  } finally {
    loading.classList.add('hidden');
  }

function displayUsers(users) {
  usersContainer.innerHTML = '';
  totalText.textContent = `Total Users: ${users.length}`;

  if (users.length === 0) {
    usersContainer.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No users found 😔</p>';
    return;
  }

  users.forEach(user => {
    const card = document.createElement('div');
    card.className = 'user-card';
    card.innerHTML = `
      <h2>${user.name}</h2>
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>City:</strong> ${user.address.city}</p>
    `;
    usersContainer.appendChild(card);
  });
}


searchInput.addEventListener('input', () => {
  const searchValue = searchInput.value.toLowerCase();
  const filtered = allUsers.filter(user =>
    user.name.toLowerCase().includes(searchValue)
  );
  displayUsers(filtered);
});

reloadBtn.addEventListener('click', () => {
  searchInput.value = '';
  fetchUsers();
});

// Load on page open
fetchUsers();}
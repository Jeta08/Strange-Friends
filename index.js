const usersBox=document.getElementById('usersBox');
const searchInput= document.getElementById('searchInput');
const citySelect= document.getElementById('citySelect');
const statusText = document.getElementById('statusText');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');

let users = [];

const API_URL = 'https://jsonplaceholder.typicode.com/users';

const cities = [
  'Gwenborough',
  'Wisokyburgh',
  'McKenziehaven',
  'South Elvis',
  'Roscoeview',
  'South Christy',
  'Howemouth',
  'Aliyaview',
  'Bartholomebury',
  'Lebsackbury'
];

const loadUsers = async() => {
    statusText.textContent='Loading users...'


const response = await fetch(API_URL); // sends request to API and waits
const data = await response.json(); // converts the response to js objects

users=data

citySelection()
renderUsers(users);
  showFilters();
};

const citySelection = () => {
  citySelect.innerHTML = `
    <option value="all">All Cities</option>
    <option value="Gwenborough">Gwenborough</option>
    <option value="Wisokyburgh">Wisokyburgh</option>
    <option value="McKenziehaven">McKenziehaven</option>
    <option value="South Elvis">South Elvis</option>
    <option value="Roscoeview">Roscoeview</option>
    <option value="South Christy">South Christy</option>
    <option value="Howemouth">Howemouth</option>
    <option value="Aliyaview">Aliyaview</option>
    <option value="Bartholomebury">Bartholomebury</option>
    <option value="Lebsackbury">Lebsackbury</option>
  `
};


const showFilters= () =>{
    searchInput.classList.remove('hidden');
    citySelect.classList.remove('hidden')
};


const filterAndRender = ()=>{
    const searchText = searchInput.value.toLowerCase();
    const selectedCity = citySelect.value;



const filteredUsers = users.filter(user =>{
    const matchesName = user.name.toLowerCase().includes(searchText)
    const matchesCity= selectedCity ==='all' || user.address.city === selectedCity;
    return matchesName && matchesCity;
  });

  renderUsers(filteredUsers); // updates the displayed user cards

}

const renderUsers = (list) => {
  usersBox.innerHTML = '';

  list.forEach(user => {
    const card = document.createElement('div');
    card.classList.add('user-card');

    card.innerHTML = `
      <img src="https://robohash.org/${user.id}?set=set1&size=180x180">
      <h3>${user.name}</h3>
      <p>${user.address.city}</p>
    `;

    card.addEventListener('click', () => showUserModal(user)); // when card is clicked, show the modal

    usersBox.appendChild(card);
  });

  statusText.textContent = `${list.length} users found`;
};


searchInput.addEventListener('input', filterAndRender);
citySelect.addEventListener('change', filterAndRender); 


const showUserModal = async (user) => {
    modalName.textContent = user.name;
    modalUsername.textContent = user.username;
    modalEmail.textContent = user.email;
    modalPhone.textContent = user.phone;
    modalWebsite.textContent = user.website;
    modalCompany.textContent = user.company.name;
    modalCity.textContent = user.address.city;

    // Fetch user's posts
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`);
    const posts = await response.json();

    postsList.innerHTML = '';
    posts.slice(0, 3).forEach(post => { // show only 3 recent posts
        const li = document.createElement('li');
        li.textContent = post.title;
        postsList.appendChild(li);
    });

    modalOverlay.classList.remove('hidden');
};

// Close modal when clicking X
closeModal.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
});



searchInput.addEventListener('input', filterAndRender);
citySelect.addEventListener('change', filterAndRender);

loadUsers();

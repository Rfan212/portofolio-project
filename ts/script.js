"use strict";
const dataKartu = [
    {
        name: 'Student Data Dashboard',
        genre: ['HTML', 'Bootstrap', 'Typescript'],
        des: 'Student data with search, filter, and average.',
        image: 'student-data.png',
    },
    {
        name: 'Weather Dashboard',
        genre: ['JavaScript', 'CSS', 'Weather API'],
        des: 'A weather forecasting website that displays real-time weather conditions, temperature, and location-based forecasts.',
        image: 'cuaca.png',
    },
    {
        name: 'E-Commerce Website',
        genre: ['PHP', 'MySQL', 'Bootstrap'],
        des: 'An online shopping platform with product catalogs, shopping cart, user authentication, and payment management.',
        image: 'ecomerce.jpg',
    },
    {
        name: 'Task Management App',
        genre: ['TypeScript', 'React', 'Tailwind CSS'],
        des: 'A productivity application to organize daily tasks, track progress, and manage projects efficiently.',
        image: 'task.jpg',
    },
    {
        name: 'Anime Explorer',
        genre: ['React', 'Bootstrap', 'API'],
        des: 'Track your anime watching progress and manage your personal watchlist.',
        image: 'anime.png',
    },
    {
        name: 'Food Delivery App',
        genre: ['React', 'Node Js', 'MongoDB'],
        des: 'A food ordering platform that allows users to browse restaurants, explore menus, place orders, and track deliveries in real time.',
        image: 'food.jpg',
    },
    {
        name: 'Online Learning Platform',
        genre: ['Laravel', 'MySQL', 'Bootstrap'],
        des: 'An online education platform where students can access courses, watch video lessons, complete quizzes, and track their learning progress.',
        image: 'online.jpg',
    },
    {
        name: 'Personal Finance Tracker',
        genre: ['TypeScript', 'Next Js', 'PostgreSQL'],
        des: 'A personal finance application to manage income, record expenses, monitor budgets, and generate monthly financial reports.',
        image: 'bank.jpg',
    },
    {
        name: 'Movie Ticket Booking',
        genre: ['Java', 'Spring Boot', 'MySQL'],
        des: 'An online cinema ticket booking system with movie listings, showtime schedules, seat selection, and booking management.',
        image: 'teater.jpg',
    },
    {
        name: 'Real Estate Platform',
        genre: ['Vue Js', 'PHP', 'MySQL'],
        des: 'A property marketplace where users can discover houses, apartments, and commercial properties with detailed listings and search filters.',
        image: 'estate.jpg',
    },
    {
        name: 'Fitness Tracker App',
        genre: ['Flutter', 'Dart', 'Firebase'],
        des: 'A fitness tracking application that helps users monitor workouts, record daily activities, and visualize their fitness progress.',
        image: 'fitnes.jpg',
    },
    {
        name: 'Inventory Management System',
        genre: ['C#', '.NET', 'SQL Server'],
        des: 'A stock management system for tracking products, monitoring inventory levels, managing suppliers, and generating business reports.',
        image: 'plant.jpg',
    },
];
function renderCard(kartu) {
    const targetKartu = document.getElementById('containerKartu');
    const wadahKartu = kartu.map((project) => {
        return `
    <div class="carousel-item">
      <a href="items.html" class="text-decoration-none"><section class="card h-100">
        <img src="../assets/img/${project.image}" class="card-img-top" alt="gambar-project"/>
          <div class="card-body p-4 border-bottom rounded-bottom d-flex flex-column">
            <p class="card-title fw-bold">${project.name}</p>
            <div class="me-5"> 
              <p class="card-text fs-sm mb-0">${project.des}</p>
            </div>
            <div class="d-flex flex-wrap gap-3 mt-auto">
              ${project.genre.map((pencar) => `<p class="mb-0 fs-sm fg-accent bg-2 p-2 rounded">${pencar}</p>`).join('')}
            </div>
          </div>
      </section></a>
    </div>`;
    });
    if (targetKartu instanceof HTMLDivElement) {
        targetKartu.innerHTML = wadahKartu.join('');
    }
}
renderCard(dataKartu);
// DARKMODE
let darkmode = localStorage.getItem('darkmode');
const themeSwitch = document.getElementById('theme-switch');
const enableDarkmode = () => {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode', 'active');
};
const disableDarkmode = () => {
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkmode', 'null');
};
if (darkmode === 'active')
    enableDarkmode();
if (themeSwitch instanceof HTMLButtonElement) {
    themeSwitch.addEventListener('click', () => {
        darkmode = localStorage.getItem('darkmode');
        darkmode !== 'active' ? enableDarkmode() : disableDarkmode();
    });
}
// KIRIM PESAN
const form = document.getElementById('pesanKontak');
if (form instanceof HTMLFormElement) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const textArea = document.getElementById('textArea').value;
        if (textArea === '') {
            alert('Tolong isi dengan benar.');
            return;
        }
        const url = `https://api.whatsapp.com/send?phone=6285229946924&text=Halo%20admin.%0ANama%20saya%20*${name}*%0AEmail%20saya%20*${email}*%0ATujuan%20saya%20*${subject}*%0A%0A*${textArea}*%0A`;
        window.open(url);
        form.reset();
    });
}
// Animation Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
        else {
            entry.target.classList.remove('show');
        }
    });
}, {
    threshold: 0.3,
});
const todoElements = document.querySelectorAll('.todo');
todoElements.forEach((el) => observer.observe(el));

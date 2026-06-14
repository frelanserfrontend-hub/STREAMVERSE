window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Navigatsiya tugmalarini bosganda faol (active) holatga o'tkazish
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(item => item.classList.remove('active'));
        this.classList.add('active');
    });
});

// 3. Qidiruv tizimi (Search Box) funksiyasi
const searchInput = document.querySelector('.search-box input');
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            alert(`"${query}" bo'yicha qidirilmoqda...`);
        }
    }
});

// 4. "My List" ga saqlash tugmasi funksiyasi
let myList = [];
function toggleMyList(movieName) {
    if (myList.includes(movieName)) {
        myList = myList.filter(item => item !== movieName);
        alert(`"${movieName}" ro'yxatdan olib tashlandi.`);
    } else {
        myList.push(movieName);
        alert(`"${movieName}" sevimlilar ro'yxatiga ("My List") qo'shildi!`);
    }
    console.log("Hozirgi ro'yxatingiz:", myList);
}

// 5. Kinoni ko'rish (Play) tugmasi bosilganda
function playVideo(title) {
    alert(`Hozir pleyer yuklanmoqda: ${title}. Sifat: 4K Ultra HD.`);
}

// 6. Kino kartasi bosilganda tafsilotlar oynasi (Details)
function openDetails(title) {
    alert(`Kino nomi: ${title}\nJanr: Sci-Fi / Drama\nYil: 2023\n\nBatafsil ma'lumot va treylerni ko'rish sahifasi yuklanmoqda.`);
}

// 7. Janrlar bosilganda saralash (Filter)
function filterGenre(genre) {
    alert(`Kinolari "${genre}" janri bo'yicha saralandi.`);
}

// 8. Slayder nuqtalariga bosganda almashish (Vizual effekt)
const dots = document.querySelectorAll('.dot');
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        alert(`${index + 1}-slayd tasviri yuklanmoqda.`);
    });
});
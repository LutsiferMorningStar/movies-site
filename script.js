let courses = [];

const ADMIN_PASSWORD = "admin123";

function loadCourses() {
  const saved = localStorage.getItem("netflixfx_courses");
  if (saved) {
    courses = JSON.parse(saved);
  } else {
    courses = [
      { id: 1, title: "Python Asoslari", img: "https://picsum.photos/id/201/300/180", video: "https://www.youtube.com/embed/dQw4w9wgxcq" },
      { id: 2, title: "HTML & CSS", img: "https://picsum.photos/id/237/300/180", video: "https://www.youtube.com/embed/dQw4w9wgxcq" }
    ];
  }
  renderCourses();
}

function saveCourses() {
  localStorage.setItem("netflixfx_courses", JSON.stringify(courses));
}

function renderCourses() {
  const container = document.getElementById('new-courses');
  container.innerHTML = '';

  courses.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <img src="${course.img}" alt="${course.title}">
      <div class="info"><h3>${course.title}</h3></div>
    `;
    card.onclick = () => playVideo(course.video);
    container.appendChild(card);
  });
}

function playVideo(url) {
  document.getElementById('videoPlayer').src = url;
  document.getElementById('videoModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('videoModal').style.display = 'none';
  document.getElementById('videoPlayer').src = '';
}

function playSampleVideo() {
  playVideo("https://www.youtube.com/embed/dQw4w9wgxcq");
}

function showAdminLogin() {
  document.getElementById('adminLoginModal').style.display = 'flex';
}

function checkAdminLogin() {
  const pass = document.getElementById('adminPassword').value;
  if (pass === ADMIN_PASSWORD) {
    document.getElementById('adminLoginModal').style.display = 'none';
    document.getElementById('home-page').classList.add('hidden');
    document.getElementById('admin-page').classList.remove('hidden');
    document.getElementById('adminPassword').value = '';
  } else {
    document.getElementById('login-error').textContent = "Noto'g'ri parol!";
  }
}

function addNewCourse() {
  const platform = document.getElementById('videoPlatform').value;
  const title = document.getElementById('courseTitle').value.trim();
  const img = document.getElementById('courseImg').value.trim();
  const videoInput = document.getElementById('videoInput').value.trim();

  if (!title || !img || !videoInput) {
    alert("Barcha maydonlarni to'ldiring!");
    return;
  }

  const embedUrl = getEmbedUrl(platform, videoInput);

  const newCourse = {
    id: Date.now(),
    title: title,
    img: img,
    video: embedUrl
  };

  courses.unshift(newCourse);
  saveCourses();
  renderCourses();

  document.getElementById('admin-message').textContent = "✅ Video muvaffaqiyatli qo'shildi!";
  setTimeout(() => {
    document.getElementById('admin-message').textContent = '';
  }, 3000);
}

function getEmbedUrl(platform, input) {
  input = input.trim();
  if (platform === "youtube") {
    if (input.includes("watch?v=")) return `https://www.youtube.com/embed/${input.split("v=")[1].split("&")[0]}`;
    if (input.includes("youtu.be/")) return `https://www.youtube.com/embed/${input.split("youtu.be/")[1].split("?")[0]}`;
    if (input.length === 11) return `https://www.youtube.com/embed/${input}`;
    return input;
  }
  return input;
}

function searchCourses() {
  const term = document.getElementById('searchInput').value.toLowerCase();
  const filtered = courses.filter(c => c.title.toLowerCase().includes(term));
  const container = document.getElementById('new-courses');
  container.innerHTML = '';
  filtered.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <img src="${course.img}" alt="${course.title}">
      <div class="info"><h3>${course.title}</h3></div>
    `;
    card.onclick = () => playVideo(course.video);
    container.appendChild(card);
  });
}

function showPage(page) {
  if (page === 'home') {
    document.getElementById('home-page').classList.remove('hidden');
    document.getElementById('admin-page').classList.add('hidden');
  }
}

// Init
window.onload = () => {
  loadCourses();
};
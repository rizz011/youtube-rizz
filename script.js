const videos = [
    {
        title: "Belajar HTML Dasar",
        channel: "Web Programming",
        thumbnail: "https://via.placeholder.com/300x150/ff0000/ffffff?text=HTML",
    },
    {
        title: "Tutorial CSS Lengkap",
        channel: "Code Academy",
        thumbnail: "https://via.placeholder.com/300x150/00ff00/ffffff?text=CSS",
    },
    {
        title: "JavaScript untuk Pemula",
        channel: "JS Mastery",
        thumbnail: "https://via.placeholder.com/300x150/0000ff/ffffff?text=JS",
    },
    {
        title: "Membuat Website Mirip YouTube",
        channel: "Rizz Dev",
        thumbnail: "https://via.placeholder.com/300x150/ff9900/ffffff?text=YouTube+Clone",
    }
];

function loadVideos() {
    const videoList = document.getElementById('video-list');
    videoList.innerHTML = '';

    videos.forEach(video => {
        const videoCard = document.createElement('div');
        videoCard.classList.add('video-card');
        videoCard.innerHTML = `
            <img src="${video.thumbnail}" alt="${video.title}" class="video-thumb">
            <div class="video-info">
                <div class="video-title">${video.title}</div>
                <div class="video-channel">${video.channel}</div>
            </div>
        `;
        videoList.appendChild(videoCard);
    });
}

function searchVideos() {
    const query = document.querySelector('.search-bar input').value.toLowerCase();
    const filteredVideos = videos
// Variabel global
let currentUser = null;
let isPlaying = false;
let currentSong = null;
let currentTime = 0;
let songDuration = 180; // 3 menit dalam detik
let progressInterval = null;
let currentLanguage = 'id';

// Terjemahan untuk berbagai bahasa
const translations = {
    id: {
        // Landing Page
        landing_title: "Ayo cari lagu mu!",
        landing_subtitle: "Jelajahi jutaan lagu dan temukan musik yang sesuai dengan selera Anda",
        get_started: "Mulai Sekarang",
        learn_more: "Pelajari Lebih Lanjut",
        feature1_title: "Koleksi Lengkap",
        feature1_desc: "Akses jutaan lagu dari berbagai genre dan era",
        feature2_title: "Rekomendasi Personal",
        feature2_desc: "Dapatkan rekomendasi lagu yang sesuai dengan selera musikmu",
        feature3_title: "Akses di Mana Saja",
        feature3_desc: "Dengarkan musik favoritmu di semua perangkat",
        
        // Login Page
        welcome: "Selamat Datang",
        login_subtitle: "Login untuk menemukan lagu favoritmu!",
        email: "Email",
        email_placeholder: "Masukkan email Anda",
        email_error: "Email tidak valid",
        password: "Password",
        password_placeholder: "Masukkan password Anda",
        password_error: "Password harus minimal 6 karakter",
        login: "Login",
        or: "Atau",
        login_spotify: "Login Dengan Spotify",
        no_account: "Tidak punya akun?",
        signup: "Daftar",
        
        // Signup Page
        create_account: "Buat Akun Baru",
        signup_subtitle: "Daftar untuk mulai menjelajahi lagu favoritmu!",
        full_name: "Nama Lengkap",
        name_placeholder: "Masukkan nama lengkap Anda",
        name_error: "Nama harus diisi",
        userName: "Buat Username",
        username_placeholder: "Buat Username baru",
        username_error: "Username belum di isi",
        confirm_password: "Konfirmasi Password",
        confirm_password_placeholder: "Konfirmasi password Anda",
        confirm_password_error: "Password tidak cocok",
        password_signup_placeholder: "Buat password (minimal 6 karakter)",
        signup_spotify: "Daftar Dengan Spotify",
        have_account: "Sudah punya akun?",
        
        // Main Page
        home: "Beranda",
        recommend: "Rekomendasi",
        playlist: "Playlist",
        history: "Riwayat",
        search_placeholder: "Cari lagu...",
        discover_title: "Temukan Semua Lagu, Album, dan Penyanyi",
        discover_subtitle: "Dengan genre yang sesuai dengan selera Anda",
        select_song: "Pilih lagu untuk diputar"
    },
    en: {
        // Landing Page
        landing_title: "Let's find your song!",
        landing_subtitle: "Explore millions of songs and discover music that matches your taste",
        get_started: "Get Started",
        learn_more: "Learn More",
        feature1_title: "Complete Collection",
        feature1_desc: "Access millions of songs from various genres and eras",
        feature2_title: "Personal Recommendations",
        feature2_desc: "Get song recommendations that match your music taste",
        feature3_title: "Access Anywhere",
        feature3_desc: "Listen to your favorite music on all devices",
        
        // Login Page
        welcome: "Welcome",
        login_subtitle: "Login to find your favorite songs!",
        email: "Email",
        email_placeholder: "Enter your email",
        email_error: "Invalid email",
        password: "Password",
        password_placeholder: "Enter your password",
        password_error: "Password must be at least 6 characters",
        login: "Login",
        or: "Or",
        login_spotify: "Login With Spotify",
        no_account: "Don't have an account?",
        signup: "Sign up",
        
        // Signup Page
        create_account: "Create New Account",
        signup_subtitle: "Sign up to start exploring your favorite songs!",
        full_name: "Full Name",
        name_placeholder: "Enter your full name",
        name_error: "Name is required",
        userName: "Create Username",
        username_placeholder: "Create a new username",
        username_error: "Username is required",
        confirm_password: "Confirm Password",
        confirm_password_placeholder: "Confirm your password",
        confirm_password_error: "Passwords don't match",
        password_signup_placeholder: "Create password (min 6 characters)",
        signup_spotify: "Sign Up With Spotify",
        have_account: "Already have an account?",
        
        // Main Page
        home: "Home",
        recommend: "Recommend",
        playlist: "Playlist",
        history: "History",
        search_placeholder: "Search songs...",
        discover_title: "Discover All Songs, Albums, and Artists",
        discover_subtitle: "With genres that match your taste",
        select_song: "Select a song to play"
    }
};

// Fungsi untuk mengganti bahasa
function changeLanguage(lang) {
    currentLanguage = lang;
    
    // Update pilihan di dropdown
    document.querySelectorAll('#languageSelect').forEach(select => {
        select.value = lang;
    });
    
    // Terjemahkan semua elemen dengan atribut data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Terjemahkan placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // Simpan preferensi bahasa
    localStorage.setItem('preferredLanguage', lang);
}

// Fungsi untuk validasi email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Fungsi untuk validasi password
function validatePassword(password) {
    return password.length >= 6;
}

// Fungsi untuk validasi username
function validateUsername(username) {
    return username.trim() !== '';
}

// Fungsi untuk menampilkan error
function showError(inputId, errorId, message) {
    const inputElement = document.getElementById(inputId);
    const errorElement = document.getElementById(errorId);
    
    if (inputElement && errorElement) {
        inputElement.classList.add('error');
        inputElement.classList.remove('success');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Fungsi untuk menampilkan sukses
function showSuccess(inputId, errorId) {
    const inputElement = document.getElementById(inputId);
    const errorElement = document.getElementById(errorId);
    
    if (inputElement && errorElement) {
        inputElement.classList.remove('error');
        inputElement.classList.add('success');
        errorElement.style.display = 'none';
    }
}

// Fungsi untuk berpindah antar halaman
function showPage(pageId) {
    // Sembunyikan semua halaman
    document.querySelectorAll('.landing-container, .auth-container, .main-container').forEach(page => {
        page.style.display = 'none';
    });
    
    // Tampilkan halaman yang dipilih
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'flex';
    }
    
    // Atur background body sesuai halaman
    if (pageId === 'mainPage') {
        document.body.style.backgroundImage = 'none';
        document.body.style.backgroundColor = '#121212';
    } else if (pageId === 'landingPage') {
        document.body.style.backgroundImage = 'url(bgpage.jpg)';
        document.body.style.backgroundColor = '';
    } else {
        document.body.style.backgroundImage = 'url(bgpage.jpg)';
        document.body.style.backgroundColor = '';
    }
}

// Event listener untuk tombol "Mulai Sekarang"
document.getElementById('getStartedBtn').addEventListener('click', function() {
    showPage('loginPage');
});

// Event listener untuk tombol "Pelajari Lebih Lanjut"
document.getElementById('learnMoreBtn').addEventListener('click', function() {
    alert(translations[currentLanguage].feature1_desc + '\n\n' + 
          translations[currentLanguage].feature2_desc + '\n\n' + 
          translations[currentLanguage].feature3_desc);
});

// Event listener untuk tombol kembali
document.getElementById('backToLandingFromLogin').addEventListener('click', function() {
    showPage('landingPage');
});

document.getElementById('backToLandingFromSignup').addEventListener('click', function() {
    showPage('landingPage');
});

// Event listener untuk login
document.getElementById('loginBtn').addEventListener('click', function() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    let isValid = true;

    // Validasi email
    if (!validateEmail(email)) {
        showError('loginEmail', 'loginEmailError', translations[currentLanguage].email_error);
        isValid = false;
    } else {
        showSuccess('loginEmail', 'loginEmailError');
    }

    // Validasi password
    if (!validatePassword(password)) {
        showError('loginPassword', 'loginPasswordError', translations[currentLanguage].password_error);
        isValid = false;
    } else {
        showSuccess('loginPassword', 'loginPasswordError');
    }

    if (isValid) {
        // Simulasi login berhasil
        currentUser = {
            name: email.split('@')[0],
            email: email
        };
        
        // Update info pengguna
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
        
        // Pindah ke halaman utama
        showPage('mainPage');
    }
});

// Event listener untuk daftar
document.getElementById('signupBtn').addEventListener('click', function() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const userName = document.getElementById('signupUsername').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    let isValid = true;

    // Validasi nama
    if (name.trim() === '') {
        showError('signupName', 'signupNameError', translations[currentLanguage].name_error);
        isValid = false;
    } else {
        showSuccess('signupName', 'signupNameError');
    }

    // Validasi email
    if (!validateEmail(email)) {
        showError('signupEmail', 'signupEmailError', translations[currentLanguage].email_error);
        isValid = false;
    } else {
        showSuccess('signupEmail', 'signupEmailError');
    }

    // Validasi Username
    if (!validateUsername(userName)) {
        showError('signupUsername', 'signupUsernameError', translations[currentLanguage].username_error);
        isValid = false;
    } else {
        showSuccess('signupUsername', 'signupUsernameError');
    }

    // Validasi password
    if (!validatePassword(password)) {
        showError('signupPassword', 'signupPasswordError', translations[currentLanguage].password_error);
        isValid = false;
    } else {
        showSuccess('signupPassword', 'signupPasswordError');
    }

    // Validasi konfirmasi password
    if (password !== confirmPassword) {
        showError('signupConfirmPassword', 'signupConfirmPasswordError', translations[currentLanguage].confirm_password_error);
        isValid = false;
    } else {
        showSuccess('signupConfirmPassword', 'signupConfirmPasswordError');
    }

    if (isValid) {
        // Simulasi pendaftaran berhasil
        currentUser = {
            name: name,
            email: email,
            username: userName
        };
        
        // Update info pengguna
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
        
        // Pindah ke halaman utama
        showPage('mainPage');
    }
});

// Event listener untuk tombol Spotify (placeholder)
document.querySelectorAll('.spotify-btn').forEach(button => {
    button.addEventListener('click', function() {
        alert(translations[currentLanguage].login_spotify + ' - Fitur akan segera hadir!');
    });
});

// Event listener untuk navigasi antara login dan signup
document.getElementById('goToSignupLink').addEventListener('click', function(e) {
    e.preventDefault();
    showPage('signupPage');
});

document.getElementById('goToLoginLink').addEventListener('click', function(e) {
    e.preventDefault();
    showPage('loginPage');
});

// Event listener untuk penggantian bahasa
document.querySelectorAll('#languageSelect').forEach(select => {
    select.addEventListener('change', function() {
        changeLanguage(this.value);
    });
});

// Fungsi untuk memutar lagu
function playSong(songElement) {
    // Reset semua status lagu aktif
    document.querySelectorAll('.song-item, .featured-song').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.play-btn').classList.remove('playing');
    });
    
    // Set lagu yang aktif
    songElement.classList.add('active');
    songElement.querySelector('.play-btn').classList.add('playing');
    
    // Update informasi lagu yang sedang diputar
    const songTitle = songElement.getAttribute('data-song');
    const songArtist = songElement.getAttribute('data-artist');
    
    document.getElementById('nowPlayingTitle').textContent = songTitle;
    document.getElementById('nowPlayingArtist').textContent = songArtist;
    
    // Set status pemutaran
    isPlaying = true;
    currentSong = songElement;
    
    // Update tombol play/pause
    document.getElementById('playPauseBtn').innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
    
    // Mulai progress bar (simulasi)
    startProgressBar();
}

// Fungsi untuk menghentikan lagu
function pauseSong() {
    isPlaying = false;
    
    // Hentikan interval progress bar
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
    
    // Update tombol play/pause
    document.getElementById('playPauseBtn').innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
}

// Fungsi untuk memulai progress bar
function startProgressBar() {
    if (!isPlaying) return;
    
    // Hentikan interval sebelumnya jika ada
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    
    currentTime = 0;
    const progressBar = document.getElementById('progress');
    const currentTimeElement = document.getElementById('currentTime');
    const durationElement = document.getElementById('duration');
    
    // Format durasi
    const minutes = Math.floor(songDuration / 60);
    const seconds = songDuration % 60;
    durationElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Update progress bar setiap detik
    progressInterval = setInterval(() => {
        if (!isPlaying) {
            clearInterval(progressInterval);
            return;
        }
        
        currentTime++;
        const progressPercent = (currentTime / songDuration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        
        // Format waktu saat ini
        const currentMinutes = Math.floor(currentTime / 60);
        const currentSeconds = currentTime % 60;
        currentTimeElement.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
        
        // Jika lagu selesai
        if (currentTime >= songDuration) {
            clearInterval(progressInterval);
            isPlaying = false;
            document.getElementById('playPauseBtn').innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
            
            // Reset progress bar
            setTimeout(() => {
                progressBar.style.width = '0%';
                currentTimeElement.textContent = '0:00';
            }, 1000);
        }
    }, 1000);
}

// Event listener untuk tombol play pada lagu
document.querySelectorAll('.play-btn').forEach(button => {
    button.addEventListener('click', function() {
        const songElement = this.closest('.song-item, .featured-song');
        
        if (currentSong === songElement && isPlaying) {
            // Jika lagu yang sama sedang diputar, pause
            pauseSong();
        } else {
            // Putar lagu yang dipilih
            playSong(songElement);
        }
    });
});

// Event listener untuk tombol play/pause di player
document.getElementById('playPauseBtn').addEventListener('click', function() {
    if (currentSong) {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong(currentSong);
        }
    } else {
        alert(translations[currentLanguage].select_song);
    }
});

// Event listener untuk progress bar
document.getElementById('progressBar').addEventListener('click', function(e) {
    if (!currentSong) return;
    
    const progressBar = this;
    const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
    const progressBarWidth = progressBar.offsetWidth;
    const progressPercent = (clickPosition / progressBarWidth) * 100;
    
    // Update progress
    document.getElementById('progress').style.width = `${progressPercent}%`;
    
    // Update waktu saat ini (simulasi)
    currentTime = Math.floor((progressPercent / 100) * songDuration);
    
    const currentMinutes = Math.floor(currentTime / 60);
    const currentSeconds = currentTime % 60;
    document.getElementById('currentTime').textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
});

// Event listener untuk navigasi menu
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Hapus kelas active dari semua link
        document.querySelectorAll('.nav-links a').forEach(item => {
            item.classList.remove('active');
        });
        
        // Tambahkan kelas active ke link yang diklik
        this.classList.add('active');
        
        // Tampilkan pesan untuk halaman yang belum dibuat
        if (!this.classList.contains('active')) {
            alert(`Halaman ${this.textContent} akan segera hadir!`);
        }
    });
});

// Event listener untuk profil pengguna
document.getElementById('userProfile').addEventListener('click', function() {
    alert(`${translations[currentLanguage].have_account.split('?')[0]}: ${currentUser ? currentUser.name : 'User'}\nEmail: ${currentUser ? currentUser.email : 'user@example.com'}`);
});

// Event listener untuk input pencarian
document.querySelector('.search-bar input').addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const songItems = document.querySelectorAll('.song-item, .featured-song');
    
    songItems.forEach(item => {
        const songTitle = item.querySelector('.song-title').textContent.toLowerCase();
        const songArtist = item.querySelector('.song-artist').textContent.toLowerCase();
        
        if (songTitle.includes(searchTerm) || songArtist.includes(searchTerm)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
});

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Tampilkan halaman landing pertama kali
    showPage('landingPage');
    
    // Cek preferensi bahasa yang disimpan
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
        changeLanguage(savedLanguage);
    } else {
        // Default ke bahasa Indonesia
        changeLanguage('id');
    }
});
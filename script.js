// ==========================================
// 0. ANIMASI LOADING "I LOVE YOU" MEMBENTUK HATI
// ==========================================
(function () {
    const PARTICLE_COUNT = 80;
    const LOVE_TEXTS = ['I love you', 'more', 'then everything', 'ily', '♡', 'luv u', 'lovee', 'love u'];

    // Parametric heart shape formula
    function heartX(t) {
        return 16 * Math.pow(Math.sin(t), 3);
    }
    function heartY(t) {
        return -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    }

    function mulaiAnimasiLoading() {
        const container = document.getElementById('love-particles-container');
        const loadingScreen = document.getElementById('love-loading-screen');
        const tapText = document.getElementById('loading-tap-text');
        if (!container || !loadingScreen) return;

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const centerX = vw / 2;
        const centerY = vh / 2;
        const scale = Math.min(vw, vh) * 0.018;

        const particles = [];

        // Generate heart shape target positions (relative to center)
        const heartPoints = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const t = (i / PARTICLE_COUNT) * Math.PI * 2;
            heartPoints.push({
                x: heartX(t) * scale,
                y: heartY(t) * scale - 20
            });
        }

        // Build all particles in a document fragment (single DOM insert)
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const el = document.createElement('span');
            el.classList.add('love-particle');
            el.textContent = LOVE_TEXTS[Math.floor(Math.random() * LOVE_TEXTS.length)];

            const fontSize = 8 + Math.random() * 6;
            el.style.fontSize = fontSize + 'px';

            // All particles start at center, use transform for positioning
            el.style.left = centerX + 'px';
            el.style.top = centerY + 'px';

            // Scatter offset from center (bottom area)
            const scatterX = -centerX + Math.random() * vw;
            const scatterY = vh * 0.1 + Math.random() * vh * 0.4;
            const rotation = -30 + Math.random() * 60;

            // Random color
            const colors = [
                'rgba(255, 182, 193, 0.9)',
                'rgba(255, 150, 180, 0.85)',
                'rgba(255, 200, 220, 0.8)',
                'rgba(220, 160, 255, 0.7)',
                'rgba(255, 255, 255, 0.6)',
                'rgba(255, 130, 170, 0.9)'
            ];
            el.style.color = colors[Math.floor(Math.random() * colors.length)];

            fragment.appendChild(el);
            particles.push({
                el: el,
                scatterX: scatterX,
                scatterY: scatterY,
                rotation: rotation,
                heartX: heartPoints[i].x,
                heartY: heartPoints[i].y
            });
        }

        container.appendChild(fragment);

        // Phase 1: Show scattered particles with staggered fade-in
        requestAnimationFrame(() => {
            particles.forEach((p, i) => {
                setTimeout(() => {
                    p.el.style.transform = 'translate(' + p.scatterX + 'px, ' + p.scatterY + 'px) rotate(' + p.rotation + 'deg)';
                    p.el.classList.add('scattered');
                }, 50 + i * 12);
            });
        });

        // Phase 2: Float particles upward slightly (1.5s)
        setTimeout(() => {
            particles.forEach(p => {
                const driftX = p.scatterX + (-40 + Math.random() * 80);
                const driftY = p.scatterY - (20 + Math.random() * 60);
                p.el.style.transform = 'translate(' + driftX + 'px, ' + driftY + 'px) rotate(' + (p.rotation * 0.5) + 'deg)';
            });
        }, 1500);

        // Phase 3: Form the heart shape (3s)
        setTimeout(() => {
            particles.forEach((p, i) => {
                const staggerDelay = (i / PARTICLE_COUNT) * 1000;
                p.el.style.transitionDuration = '2.5s';
                p.el.style.transitionDelay = staggerDelay + 'ms';

                setTimeout(() => {
                    p.el.style.transform = 'translate(' + p.heartX + 'px, ' + p.heartY + 'px) rotate(0deg) scale(1)';
                    p.el.classList.remove('scattered');
                    p.el.classList.add('formed');
                }, 30);
            });
        }, 3000);

        // Phase 4: Add glow pulse & sparkles after heart is formed (6.5s)
        setTimeout(() => {
            particles.forEach((p, i) => {
                p.el.classList.add('glow-pulse');
            });

            buatSparkles(container, heartPoints, centerX, centerY);
            if (tapText) tapText.classList.add('show');
        }, 6500);

        // Click/tap to dismiss with planet transition
        let bisaDismiss = false;
        setTimeout(() => { bisaDismiss = true; }, 6000);
        loadingScreen.addEventListener('click', function () {
            if (!bisaDismiss) return;
            bisaDismiss = false;

            if (tapText) tapText.classList.remove('show');

            // Phase A: SUCK particles into the center
            particles.forEach((p) => {
                p.el.style.transitionDuration = '0.8s';
                p.el.style.transitionDelay = (Math.random() * 150) + 'ms';
                p.el.style.transitionTimingFunction = 'cubic-bezier(0.5, 0, 1, 0.5)';
                p.el.style.transform = 'translate(0px, 0px) scale(0) rotate(180deg)';
                p.el.style.opacity = '0';
            });

            // Phase B: Fade out screen
            setTimeout(() => {
                loadingScreen.style.transition = 'opacity 1s ease';
                loadingScreen.style.opacity = '0';
            }, 800);

            // Phase C: Show PIN screen instead of landing page
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                const pinScreen = document.getElementById('pin-screen');
                if (pinScreen) {
                    pinScreen.style.display = 'flex';
                    // Delay sedikit agar transisi CSS jalan
                    setTimeout(() => {
                        pinScreen.classList.add('active');
                    }, 50);
                }
            }, 1800);
        });

        // ==========================================
        // PIN VALIDATION LOGIC (Pop-Up Notifikasi)
        // ==========================================
        const pinInput = document.getElementById('pin-input');
        const pinPopupOverlay = document.getElementById('pin-popup-overlay');
        const pinPopupBox = document.getElementById('pin-popup-box');
        const pinPopupImg = document.getElementById('pin-popup-img');
        const pinPopupEmoji = document.getElementById('pin-popup-emoji');
        const pinPopupMsg = document.getElementById('pin-popup-msg');
        const pinPopupClose = document.getElementById('pin-popup-close');

        // DEFAULT PIN: Silakan ubah angka ini jika ingin PIN lain
        const SECRET_PIN = "2708";

        let pinAttempt = 0;
        let popupTimeout = null;

        // Konfigurasi pesan & tampilan setiap percobaan salah
        const wrongConfigs = [
            {
                // Percobaan pertama: tampilkan foto kucing
                showCat: true,
                emoji: '',
                message: 'Masa tanggal spesial kita lupa?',
                buttonText: 'Iya iya maaf 😭'
            },
            {
                // Percobaan kedua: foto kucing marah
                showCat: true,
                catSrc: 'img/cat-angry.png',
                emoji: '',
                message: 'Serius lupa?!\nYaudah coba lagi deh.',
                buttonText: 'Sekali lagi 🙏'
            },
            {
                // Percobaan ketiga+: foto kucing thumbs up
                showCat: true,
                catSrc: 'img/cat-thumbsup.png',
                emoji: '',
                message: 'Kalau masih salah,\nketerlaluan sih.',
                buttonText: 'Ampun 😭'
            }
        ];

        function showPinPopup(config, isSuccess) {
            // Bersihkan timeout sebelumnya
            if (popupTimeout) clearTimeout(popupTimeout);

            // Reset semua state
            pinPopupBox.classList.remove('popup-success', 'shake-popup');
            pinPopupImg.classList.remove('wiggle-cat', 'hidden-img');
            pinPopupEmoji.classList.remove('show-emoji');
            pinPopupEmoji.textContent = '';

            if (isSuccess) {
                // Tampilan sukses — pakai foto kucing senang
                pinPopupImg.src = 'img/cat-success.png';
                pinPopupImg.classList.remove('hidden-img');
                pinPopupBox.classList.add('popup-success');
                pinPopupMsg.textContent = config.message;
                pinPopupClose.textContent = config.buttonText;
                setTimeout(() => {
                    pinPopupImg.classList.add('wiggle-cat');
                }, 400);
            } else {
                // Tampilan salah
                if (config.showCat) {
                    // Tampilkan gambar kucing + animasi wiggle
                    pinPopupImg.src = config.catSrc || 'img/cat-warning.png';
                    pinPopupImg.classList.remove('hidden-img');
                    setTimeout(() => {
                        pinPopupImg.classList.add('wiggle-cat');
                    }, 400);
                } else {
                    // Sembunyikan gambar, tampilkan emoji
                    pinPopupImg.classList.add('hidden-img');
                    pinPopupEmoji.textContent = config.emoji;
                    pinPopupEmoji.classList.add('show-emoji');
                    // Tambah padding atas karena tidak ada gambar yang menonjol
                    pinPopupBox.style.paddingTop = '30px';
                }

                pinPopupMsg.textContent = config.message;
                pinPopupClose.textContent = config.buttonText;

                // Shake animation setelah muncul
                setTimeout(() => {
                    pinPopupBox.classList.add('shake-popup');
                }, 500);
            }

            // Tampilkan pop-up
            pinPopupOverlay.classList.add('show-popup');
        }

        function closePinPopup() {
            pinPopupOverlay.classList.remove('show-popup');
            if (popupTimeout) clearTimeout(popupTimeout);
            // Reset padding
            pinPopupBox.style.paddingTop = '';
        }

        // Event listener untuk tombol tutup
        if (pinPopupClose) {
            pinPopupClose.addEventListener('click', closePinPopup);
        }

        // Tutup pop-up dengan klik overlay (di luar box)
        if (pinPopupOverlay) {
            pinPopupOverlay.addEventListener('click', function (e) {
                if (e.target === pinPopupOverlay) {
                    closePinPopup();
                }
            });
        }

        if (pinInput) {
            pinInput.addEventListener('input', function () {
                if (pinInput.value.length === SECRET_PIN.length) {
                    // Delay sedikit agar digit terakhir terasa diketik
                    setTimeout(() => {
                        if (pinInput.value === SECRET_PIN) {
                            // PIN BENAR
                            showPinPopup({
                                message: 'Valid!\nLanjut ya sayang~',
                                buttonText: 'Lanjut 💕'
                            }, true);

                            // Auto-close dan lanjut setelah 2 detik
                            popupTimeout = setTimeout(() => {
                                closePinPopup();
                                setTimeout(() => {
                                    const pinScreen = document.getElementById('pin-screen');
                                    pinScreen.classList.remove('active');

                                    setTimeout(() => {
                                        pinScreen.style.display = 'none';
                                        const landingPage = document.getElementById('landing-page');
                                        if (landingPage) landingPage.style.display = '';
                                    }, 1000);
                                }, 300);
                            }, 2000);

                            // Juga lanjut saat tombol diklik
                            pinPopupClose.onclick = function () {
                                closePinPopup();
                                setTimeout(() => {
                                    const pinScreen = document.getElementById('pin-screen');
                                    pinScreen.classList.remove('active');

                                    setTimeout(() => {
                                        pinScreen.style.display = 'none';
                                        const landingPage = document.getElementById('landing-page');
                                        if (landingPage) landingPage.style.display = '';
                                    }, 1000);
                                }, 300);
                            };
                        } else {
                            // PIN SALAH
                            const configIndex = Math.min(pinAttempt, wrongConfigs.length - 1);
                            showPinPopup(wrongConfigs[configIndex], false);
                            pinAttempt++;

                            pinInput.classList.add('shake-animation');
                            setTimeout(() => pinInput.classList.remove('shake-animation'), 400);
                            pinInput.value = '';

                            // Reset tombol close ke default
                            pinPopupClose.onclick = closePinPopup;
                        }
                    }, 150);
                }
            });
        }
    }

    function buatSparkles(container, heartPoints, centerX, centerY) {
        const sparkleInterval = setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.classList.add('heart-sparkle');

            const randomPoint = heartPoints[Math.floor(Math.random() * heartPoints.length)];
            const offsetX = -15 + Math.random() * 30;
            const offsetY = -15 + Math.random() * 30;

            sparkle.style.left = (centerX + randomPoint.x + offsetX) + 'px';
            sparkle.style.top = (centerY + randomPoint.y + offsetY) + 'px';
            sparkle.style.animation = 'sparkleFloat ' + (1.5 + Math.random() * 1.5) + 's ease-out forwards';

            container.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 3000);
        }, 400);

        document.getElementById('love-loading-screen').addEventListener('click', () => {
            clearInterval(sparkleInterval);
        }, { once: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mulaiAnimasiLoading);
    } else {
        mulaiAnimasiLoading();
    }
})();

// ==========================================
// 1. FUNGSI LIGHTBOX, PEMUTAR SPOTIFY/YOUTUBE & INTERACTIVE DECK "THE LITTLE THINGS"
// ==========================================
let bgMusicAutoPausedByModal = false;

// Konversi otomatis link YouTube biasa / shorts / youtu.be menjadi link embed agar selalu bisa diputar
function normalizeEmbedUrl(rawUrl) {
    if (!rawUrl) return "";
    const url = rawUrl.trim();

    if (url.includes('youtube.com/embed/')) {
        return url;
    }

    // Deteksi youtu.be/VIDEO_ID, youtube.com/watch?v=VIDEO_ID, youtube.com/shorts/VIDEO_ID
    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|shorts\/|live\/))([a-zA-Z0-9_-]{11})/);
    if (ytMatch && ytMatch[1]) {
        return 'https://www.youtube.com/embed/' + ytMatch[1] + '?autoplay=1&rel=0';
    }

    return url;
}

function bukaModalDariElemen(el) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalIframe = document.getElementById('modal-iframe');
    const modalCaption = document.getElementById('modal-caption');
    if (!modal || !modalImg || !modalIframe) return;

    // Reset konten modal
    if (modalCaption) modalCaption.innerText = "";
    modalImg.style.display = 'block';
    modalImg.style.aspectRatio = "";
    modalIframe.style.display = 'none';
    modalIframe.src = "";

    // A. JIKA KARTU MEMILIKI EMBED (Spotify / YouTube / Facebook)
    if (el.classList.contains('planet-card') && el.hasAttribute('data-embed')) {
        modalImg.style.display = 'none';
        modalIframe.style.display = 'block';

        const rawUrl = el.getAttribute('data-embed');
        const embedUrl = normalizeEmbedUrl(rawUrl);
        modalIframe.src = embedUrl;

        modalIframe.classList.remove('iframe-spotify', 'iframe-youtube', 'iframe-facebook');
        if (embedUrl.includes('youtube.com') || embedUrl.includes('youtu.be')) {
            modalIframe.classList.add('iframe-youtube');
        } else if (embedUrl.includes('spotify.com')) {
            modalIframe.classList.add('iframe-spotify');
        } else if (embedUrl.includes('facebook.com')) {
            modalIframe.classList.add('iframe-facebook');
        }

        // Pause musik latar sementara agar suara lagu/video YouTube tidak bertabrakan
        const bgMusic = document.getElementById('bg-music');
        if (bgMusic && !bgMusic.paused) {
            bgMusic.pause();
            bgMusicAutoPausedByModal = true;
            const iconPlay = document.getElementById('icon-play');
            const iconPause = document.getElementById('icon-pause');
            if (iconPlay) iconPlay.style.display = 'block';
            if (iconPause) iconPause.style.display = 'none';
        }

        const customCaption = el.getAttribute('data-caption');
        const fallbackEl = el.querySelector('.planet-caption');
        const teksCaption = customCaption ? customCaption : (fallbackEl ? fallbackEl.innerText : '');
        if (modalCaption) modalCaption.innerText = teksCaption;
    }
    // B. JIKA KARTU THE LITTLE THINGS BIASA (Foto)
    else if (el.classList.contains('planet-card')) {
        const imgEl = el.querySelector('img');
        if (imgEl) modalImg.src = imgEl.src;
        modalImg.style.aspectRatio = "3 / 4";

        const customCaption = el.getAttribute('data-caption');
        const fallbackEl = el.querySelector('.planet-caption');
        const teksCaption = customCaption ? customCaption : (fallbackEl ? fallbackEl.innerText : '');
        if (modalCaption) modalCaption.innerText = teksCaption;
    }
    // C. JIKA POLAROID
    else if (el.classList.contains('polaroid')) {
        const imgEl = el.querySelector('img');
        if (imgEl) modalImg.src = imgEl.src;
        modalImg.style.aspectRatio = "3 / 4";
    }
    // D. JIKA GALERI KENANGAN
    else {
        modalImg.src = el.src;
        modalImg.style.aspectRatio = "9 / 16";
    }

    modal.classList.add('show-modal');
}

document.addEventListener("DOMContentLoaded", function () {
    // 1A. Pasang klik lightbox untuk Galeri & Polaroid
    const daftarFotoBiasa = document.querySelectorAll('.gallery-scroll img, .polaroid');
    daftarFotoBiasa.forEach(foto => {
        foto.addEventListener('click', function () {
            bukaModalDariElemen(this);
        });
    });

    // 1B. Inisialisasi Interactive Collector Deck ("The little things i know about you")
    const ltStage = document.getElementById('lt-stage');
    const ltCards = Array.from(document.querySelectorAll('.lt-card'));
    const ltTabs = Array.from(document.querySelectorAll('.lt-tab'));
    const ltDots = Array.from(document.querySelectorAll('.lt-dot'));
    const ltPrevBtn = document.getElementById('lt-prev-btn');
    const ltNextBtn = document.getElementById('lt-next-btn');

    if (ltCards.length > 0) {
        let activeIdx = 0;
        const total = ltCards.length;

        // Sinkronkan teks jawaban kartu dari data-caption secara otomatis
        ltCards.forEach(card => {
            const cap = card.getAttribute('data-caption');
            const ansEl = card.querySelector('.lt-card-answer');
            if (cap && ansEl) {
                ansEl.textContent = cap;
            }
        });

        function getBaseTransform(diff) {
            const isMobile = window.innerWidth <= 600;
            if (diff === 0) {
                return 'translate3d(0px, 0px, 55px) rotateZ(0deg) rotateY(0deg) scale(1)';
            }
            if (Math.abs(diff) === 1) {
                const dir = diff > 0 ? 1 : -1;
                const tx = isMobile ? 58 * dir : 106 * dir;
                const rz = isMobile ? 6.5 * dir : 8 * dir;
                const ry = isMobile ? -12 * dir : -14 * dir;
                const sc = isMobile ? 0.86 : 0.88;
                return `translate3d(${tx}px, 14px, -25px) rotateZ(${rz}deg) rotateY(${ry}deg) scale(${sc})`;
            }
            const dir = diff > 0 ? 1 : -1;
            const tx = isMobile ? 96 * dir : 184 * dir;
            const rz = isMobile ? 12 * dir : 14.5 * dir;
            const ry = isMobile ? -18 * dir : -22 * dir;
            const sc = isMobile ? 0.74 : 0.76;
            return `translate3d(${tx}px, 30px, -85px) rotateZ(${rz}deg) rotateY(${ry}deg) scale(${sc})`;
        }

        function renderDeck() {
            ltCards.forEach((card, idx) => {
                // Circular signed offset dalam rentang [-2, -1, 0, 1, 2]
                let diff = idx - activeIdx;
                if (diff > Math.floor(total / 2)) diff -= total;
                if (diff < -Math.floor(total / 2)) diff += total;

                card.classList.remove('is-tilting');
                card.style.transition = '';
                card.style.transform = getBaseTransform(diff);

                if (diff === 0) {
                    card.classList.add('is-active');
                    card.style.zIndex = '10';
                    card.style.opacity = '1';
                    card.style.filter = 'brightness(1)';
                } else if (Math.abs(diff) === 1) {
                    card.classList.remove('is-active');
                    card.style.zIndex = '7';
                    card.style.opacity = '0.76';
                    card.style.filter = 'brightness(0.66)';
                } else {
                    card.classList.remove('is-active');
                    card.style.zIndex = '4';
                    card.style.opacity = '0.4';
                    card.style.filter = 'brightness(0.46)';
                }
            });

            // Update tab aktif & dot aktif
            ltTabs.forEach((tab, i) => tab.classList.toggle('active', i === activeIdx));
            ltDots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));

            // Update warna ambient aura sesuai kartu aktif
            if (ltStage) {
                const theme = ltCards[activeIdx].getAttribute('data-theme') || 'peach';
                ltStage.setAttribute('data-mood', theme);
            }
        }

        function setActiveCard(newIndex) {
            activeIdx = ((newIndex % total) + total) % total;
            renderDeck();
        }

        // Klik kartu: jika kartu samping -> bawa ke tengah; jika sudah di tengah -> buka foto / putar YouTube & Spotify
        ltCards.forEach((card, idx) => {
            card.addEventListener('click', function (e) {
                if (e.target.closest('.lt-heart-btn')) return;
                if (idx !== activeIdx) {
                    setActiveCard(idx);
                } else {
                    bukaModalDariElemen(card);
                }
            });

            // Efek 3D Holographic Tilt halus khusus pada kartu aktif (Desktop pointer)
            card.addEventListener('mousemove', function (e) {
                if (idx !== activeIdx) return;
                const rect = card.getBoundingClientRect();
                const relX = (e.clientX - rect.left) / rect.width;
                const relY = (e.clientY - rect.top) / rect.height;
                const rotY = (relX - 0.5) * 14;
                const rotX = (0.5 - relY) * 12;

                card.classList.add('is-tilting');
                card.style.transition = 'transform 0.12s ease-out';
                card.style.setProperty('--glare-x', (relX * 100).toFixed(1) + '%');
                card.style.setProperty('--glare-y', (relY * 100).toFixed(1) + '%');
                card.style.transform = `translate3d(0px, -4px, 65px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.02)`;
            });

            card.addEventListener('mouseleave', function () {
                if (idx !== activeIdx) return;
                card.classList.remove('is-tilting');
                card.style.transition = '';
                card.style.transform = getBaseTransform(0);
            });

            // Tombol Hati Interaktif (Like + Burst Hati Melayang)
            const heartBtn = card.querySelector('.lt-heart-btn');
            if (heartBtn) {
                heartBtn.addEventListener('click', function (e) {
                    e.stopPropagation();
                    const liked = heartBtn.classList.toggle('is-liked');
                    heartBtn.textContent = liked ? '♥' : '♡';

                    if (liked) {
                        const symbols = ['♥', '✦', '♡', '💖'];
                        for (let i = 0; i < 5; i++) {
                            const spark = document.createElement('span');
                            spark.className = 'lt-floating-heart';
                            spark.textContent = symbols[i % symbols.length];
                            spark.style.right = (16 + (Math.random() * 16 - 8)) + 'px';
                            spark.style.top = '18px';
                            spark.style.color = i % 2 === 0 ? '#ff8fab' : '#ffe49e';
                            spark.style.setProperty('--hx', (-22 + Math.random() * 44).toFixed(1) + 'px');
                            spark.style.setProperty('--hr', (-25 + Math.random() * 50).toFixed(0) + 'deg');
                            card.appendChild(spark);
                            setTimeout(() => spark.remove(), 1000);
                        }
                    }
                });
            }
        });

        // Klik Tab Kategori & Dot Indikator
        ltTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const idx = parseInt(tab.getAttribute('data-index'), 10);
                if (!isNaN(idx)) setActiveCard(idx);
            });
        });

        ltDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.getAttribute('data-index'), 10);
                if (!isNaN(idx)) setActiveCard(idx);
            });
        });

        if (ltPrevBtn) ltPrevBtn.addEventListener('click', () => setActiveCard(activeIdx - 1));
        if (ltNextBtn) ltNextBtn.addEventListener('click', () => setActiveCard(activeIdx + 1));

        // Gestur Swipe Kiri / Kanan di Layar Sentuh (HP)
        if (ltStage) {
            let touchStartX = 0;
            let touchStartY = 0;
            let isSwiping = false;

            ltStage.addEventListener('touchstart', function (e) {
                if (e.touches.length !== 1) return;
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                isSwiping = true;
            }, { passive: true });

            ltStage.addEventListener('touchend', function (e) {
                if (!isSwiping || e.changedTouches.length === 0) return;
                isSwiping = false;
                const dx = e.changedTouches[0].clientX - touchStartX;
                const dy = e.changedTouches[0].clientY - touchStartY;

                // Pastikan gerakan dominan horizontal agar tidak mengganggu scroll halaman
                if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    if (dx < 0) {
                        setActiveCard(activeIdx + 1);
                    } else {
                        setActiveCard(activeIdx - 1);
                    }
                }
            }, { passive: true });
        }

        // Responsif saat ukuran layar berubah
        window.addEventListener('resize', renderDeck);

        // Render posisi awal
        renderDeck();
    }

    const semuaTeksKetikan = document.querySelectorAll('.typing-text');
    semuaTeksKetikan.forEach(el => {
        el.setAttribute('data-teks', el.innerHTML);
        el.innerHTML = '';
    });
});

// Fungsi Menutup Layar & Menghentikan Lagu/Video Embed
function tutupModal(event) {
    // Jika user mengeklik tepat pada gambar/iframe, jangan tutup modal tanpa sengaja
    if (event && (event.target.id === 'modal-img' || event.target.id === 'modal-iframe')) {
        return;
    }

    const modal = document.getElementById('image-modal');
    const modalIframe = document.getElementById('modal-iframe');

    if (modal) {
        modal.classList.remove('show-modal');
        if (modalIframe) {
            modalIframe.src = "";
        }
    }

    // Lanjutkan kembali musik latar jika sebelumnya di-pause otomatis oleh modal embed
    if (bgMusicAutoPausedByModal) {
        bgMusicAutoPausedByModal = false;
        const bgMusic = document.getElementById('bg-music');
        if (bgMusic) {
            bgMusic.play().then(() => {
                const iconPlay = document.getElementById('icon-play');
                const iconPause = document.getElementById('icon-pause');
                if (iconPlay) iconPlay.style.display = 'none';
                if (iconPause) iconPause.style.display = 'block';
            }).catch(() => { });
        }
    }
}

// ==========================================
// 2. FUNGSI KADO & TRANSISI SINEMATIK KE KONTEN UTAMA
// ==========================================
let sedangTransisiKado = false;

function bukaKado() {
    if (sedangTransisiKado) return;
    sedangTransisiKado = true;

    const landingPage = document.getElementById('landing-page');
    const mainContent = document.getElementById('main-content');
    const bouquetContainer = document.querySelector('.bouquet-container');
    const bouquetImg = document.querySelector('.bouquet-img');
    const stage = document.getElementById('gift-transition-stage');

    // --- 1. MULAI MUSIK LANGSUNG SAAT KLIK (Aman dari blokir autoplay) ---
    const bgMusic = document.getElementById('bg-music');
    const musicPopup = document.getElementById('music-popup');

    if (bgMusic) {
        try {
            bgMusic.volume = 0.2;
        } catch (e) { /* iOS Safari read-only volume */ }

        bgMusic.play().then(() => {
            // Swell volume bertahap agar terasa sinematik
            let vol = 0.2;
            const volTimer = setInterval(() => {
                vol = Math.min(1, vol + 0.08);
                try {
                    bgMusic.volume = vol;
                } catch (e) {
                    clearInterval(volTimer);
                }
                if (vol >= 1) clearInterval(volTimer);
            }, 140);
        }).catch(() => {
            console.log("Browser memblokir autoplay, tidak masalah.");
        });
    }

    // --- 2. HITUNG TITIK PUSAT KUCING/BOUQUET ---
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;
    if (bouquetImg) {
        const rect = bouquetImg.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            originX = rect.left + rect.width / 2;
            originY = rect.top + rect.height / 2;
        }
    }

    // Animasi kucing bercahaya & melayang naik
    if (bouquetContainer) {
        bouquetContainer.classList.add('bouquet-awakening');
    }

    // Aktifkan stage transisi kosmik & portal hati
    if (stage) {
        stage.style.setProperty('--origin-x', originX + 'px');
        stage.style.setProperty('--origin-y', originY + 'px');
        stage.classList.add('is-active');
    }

    // Jalankan mesin partikel 60fps (Supernova Kelopak + Hati + Warp Bintang)
    jalankanCanvasTransisiKado(originX, originY);

    // --- 3. SAAT PUNCAK CAHAYA ROSE-GOLD PORTAL: BUKA HALAMAN UTAMA ---
    setTimeout(() => {
        if (landingPage) landingPage.style.display = 'none';
        window.scrollTo(0, 0);

        if (mainContent) {
            mainContent.classList.remove('hidden');
            const firstSlide = mainContent.querySelector('.slide');
            if (firstSlide) {
                firstSlide.classList.add('first-slide-cinema');
                setTimeout(() => {
                    firstSlide.classList.remove('first-slide-cinema');
                }, 1800);
            }
        }

        jalankanAnimasiScroll();
        buatHujanBunga();
    }, 2100);

    // Munculkan pop-up Now Playing saat kartu pertama mulai terbuka
    if (musicPopup) {
        setTimeout(() => {
            musicPopup.classList.add('show-music');
        }, 2650);
    }

    // --- 4. BERSIHKAN OVERLAY TRANSISI SETELAH TIRAI CAHAYA MEMUDAR ---
    setTimeout(() => {
        if (stage) {
            stage.classList.remove('is-active');
        }
    }, 3450);
}

function jalankanCanvasTransisiKado(originX, originY) {
    const canvas = document.getElementById('transition-warp-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let vw = window.innerWidth;
    let vh = window.innerHeight;

    function resizeCanvas() {
        vw = window.innerWidth;
        vh = window.innerHeight;
        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();

    const isMobile = vw < 600;
    const burstCount = isMobile ? 68 : 105;
    const warpCount = isMobile ? 55 : 85;
    const maxRadius = Math.hypot(vw, vh) * 0.75;

    const palette = [
        '#fff0f5', // Soft pearl blush
        '#ffb6c1', // Baby pink
        '#ff8da8', // Rose pink
        '#ffe49e', // Champagne gold
        '#ffd6e7', // Pastel sakura
        '#e5c3ff'  // Soft cosmic lilac
    ];

    // 1. Gelombang kejut bercahaya (Shockwave Rings)
    const shockwaves = [
        { delay: 0, radius: 10, speed: isMobile ? 11 : 15, alpha: 0.9, width: 3.5, color: '#fff0f5' },
        { delay: 140, radius: 6, speed: isMobile ? 8.5 : 11.5, alpha: 0.8, width: 2.5, color: '#ffb6c1' },
        { delay: 300, radius: 6, speed: isMobile ? 6.5 : 9, alpha: 0.75, width: 2, color: '#ffe49e' }
    ];

    // 2. Ledakan partikel kelopak sakura, hati, & kilau bintang dari kucing
    const types = ['petal', 'petal', 'heart', 'star', 'orb'];
    const burstParticles = [];
    for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.25;
        const speed = 2.5 + Math.random() * (isMobile ? 9.5 : 13.5);
        burstParticles.push({
            x: originX,
            y: originY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 5 + Math.random() * 9,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.12,
            swirl: (Math.random() > 0.5 ? 1 : -1) * (0.012 + Math.random() * 0.018),
            drag: 0.962 + Math.random() * 0.018,
            alpha: 0.85 + Math.random() * 0.15,
            decay: 0.0045 + Math.random() * 0.005,
            color: palette[Math.floor(Math.random() * palette.length)],
            type: types[Math.floor(Math.random() * types.length)]
        });
    }

    // 3. Lorong Warp Bintang Kosmik (3D Starlight Tunnel menuju Portal Hati)
    const warpStars = [];
    for (let i = 0; i < warpCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const dist = 25 + Math.random() * (Math.min(vw, vh) * 0.52);
        warpStars.push({
            cos: Math.cos(theta),
            sin: Math.sin(theta),
            baseDist: dist,
            z: 0.15 + Math.random() * 0.85,
            speed: 0.014 + Math.random() * 0.022,
            color: palette[Math.floor(Math.random() * palette.length)],
            thickness: 1.1 + Math.random() * 1.9
        });
    }

    function drawMiniHeart(size) {
        const s = size * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.85);
        ctx.bezierCurveTo(-s * 1.3, -s * 0.1, -s * 0.7, -s * 1.2, 0, -s * 0.45);
        ctx.bezierCurveTo(s * 0.7, -s * 1.2, s * 1.3, -s * 0.1, 0, s * 0.85);
        ctx.closePath();
        ctx.fill();
    }

    function drawSakuraPetal(size) {
        const w = size * 0.52;
        const h = size * 0.95;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.5);
        ctx.bezierCurveTo(-w * 1.15, h * 0.15, -w * 0.95, -h * 0.65, -w * 0.18, -h * 0.5);
        ctx.lineTo(0, -h * 0.32);
        ctx.lineTo(w * 0.18, -h * 0.5);
        ctx.bezierCurveTo(w * 0.95, -h * 0.65, w * 1.15, h * 0.15, 0, h * 0.5);
        ctx.closePath();
        ctx.fill();
    }

    function drawFourPointStar(size) {
        const outer = size * 0.75;
        const inner = outer * 0.24;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? outer : inner;
            const a = (i * Math.PI) / 4;
            if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
    }

    const startTime = performance.now();
    const totalDuration = 3150;

    function animate(now) {
        const elapsed = now - startTime;
        if (elapsed > totalDuration) {
            ctx.clearRect(0, 0, vw, vh);
            return;
        }

        ctx.clearRect(0, 0, vw, vh);

        // A. Render Shockwave Rings
        for (let i = 0; i < shockwaves.length; i++) {
            const sw = shockwaves[i];
            if (elapsed < sw.delay) continue;
            sw.radius += sw.speed;
            sw.speed *= 0.975;
            const progress = Math.min(1, sw.radius / maxRadius);
            const alpha = sw.alpha * (1 - progress);

            if (alpha > 0.01) {
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.strokeStyle = sw.color;
                ctx.lineWidth = sw.width * (1 - progress * 0.5);
                ctx.shadowBlur = 16;
                ctx.shadowColor = sw.color;
                ctx.beginPath();
                ctx.arc(originX, originY, sw.radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }
        }

        // B. Render Warp Tunnel Streaks (aktif mulai 420ms -> 2400ms)
        if (elapsed > 420 && elapsed < 2450) {
            const warpFadeIn = Math.min(1, (elapsed - 420) / 450);
            const warpFadeOut = elapsed > 1950 ? Math.max(0, 1 - (elapsed - 1950) / 500) : 1;
            const warpOpacity = warpFadeIn * warpFadeOut;
            const cx = vw / 2;
            const cy = vh / 2;
            const accel = elapsed > 1550 ? 2.1 : 1.0;

            ctx.save();
            ctx.lineCap = 'round';
            for (let i = 0; i < warpStars.length; i++) {
                const st = warpStars[i];
                const prevZ = st.z;
                st.z -= st.speed * accel;
                if (st.z <= 0.06) {
                    st.z = 0.95;
                    continue;
                }

                const r1 = st.baseDist / prevZ;
                const r2 = st.baseDist / st.z;
                const x1 = cx + st.cos * r1;
                const y1 = cy + st.sin * r1;
                const x2 = cx + st.cos * r2;
                const y2 = cy + st.sin * r2;

                ctx.globalAlpha = warpOpacity * Math.min(1, (1 - st.z) * 1.25);
                ctx.strokeStyle = st.color;
                ctx.lineWidth = st.thickness * (1.15 - st.z * 0.6);
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
            }
            ctx.restore();
        }

        // C. Render Supernova Burst Particles
        for (let i = 0; i < burstParticles.length; i++) {
            const p = burstParticles[i];
            if (p.alpha <= 0.01) continue;

            // Swirl lembut + hambatan udara
            const cosS = Math.cos(p.swirl);
            const sinS = Math.sin(p.swirl);
            const nvx = (p.vx * cosS - p.vy * sinS) * p.drag;
            const nvy = (p.vx * sinS + p.vy * cosS) * p.drag;
            p.vx = nvx;
            p.vy = nvy - 0.025; // sedikit melayang ke atas
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vRot;

            if (elapsed > 600) {
                p.alpha -= p.decay;
            }

            if (p.alpha <= 0.01) continue;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;

            if (p.type === 'heart') {
                drawMiniHeart(p.size);
            } else if (p.type === 'petal') {
                drawSakuraPetal(p.size);
            } else if (p.type === 'star') {
                drawFourPointStar(p.size);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, p.size * 0.32, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

function buatHujanBunga() {
    const container = document.getElementById('flower-rain');
    if (!container) return;

    const isMobile = window.innerWidth < 600;
    const petalTotal = isMobile ? 28 : 44;
    const sparkleTotal = isMobile ? 14 : 22;
    const fragment = document.createDocumentFragment();

    // 1. Kelopak Sakura 3D Melayang Lembut (Afterglow)
    for (let i = 0; i < petalTotal; i++) {
        const wrap = document.createElement('div');
        wrap.className = 'sakura-petal-wrap';

        const shape = document.createElement('span');
        shape.className = 'sakura-petal-shape';
        if (i % 4 === 0) shape.classList.add('petal-gold-tint');
        else if (i % 3 === 0) shape.classList.add('petal-deep-rose');

        const size = 11 + Math.random() * 11;
        const fallDur = 3.8 + Math.random() * 3.2;
        const swayDur = 1.8 + Math.random() * 1.6;
        const delay = Math.random() * 1.9;
        const driftX = (-45 + Math.random() * 90).toFixed(1) + 'px';

        wrap.style.left = (Math.random() * 100).toFixed(2) + 'vw';
        wrap.style.setProperty('--drift-x', driftX);
        wrap.style.animationDuration = fallDur.toFixed(2) + 's';
        wrap.style.animationDelay = delay.toFixed(2) + 's';

        shape.style.width = size.toFixed(1) + 'px';
        shape.style.height = (size * 1.32).toFixed(1) + 'px';
        shape.style.animationDuration = swayDur.toFixed(2) + 's';
        shape.style.animationDelay = (Math.random() * 0.8).toFixed(2) + 's';

        wrap.appendChild(shape);
        fragment.appendChild(wrap);

        setTimeout(() => {
            wrap.remove();
        }, (fallDur + delay + 0.4) * 1000);
    }

    // 2. Debu Bintang Keemasan & Hati Mungil Bercahaya
    const symbols = ['✦', '✧', '♡', '✦'];
    for (let j = 0; j < sparkleTotal; j++) {
        const glint = document.createElement('div');
        glint.className = 'sakura-stardust';
        glint.textContent = symbols[j % symbols.length];

        const dur = 3.2 + Math.random() * 2.5;
        const delay = Math.random() * 1.8;

        glint.style.left = (Math.random() * 100).toFixed(2) + 'vw';
        glint.style.fontSize = (10 + Math.random() * 10).toFixed(0) + 'px';
        glint.style.animationDuration = dur.toFixed(2) + 's';
        glint.style.animationDelay = delay.toFixed(2) + 's';

        fragment.appendChild(glint);

        setTimeout(() => {
            glint.remove();
        }, (dur + delay + 0.4) * 1000);
    }

    container.appendChild(fragment);
}

// ==========================================
// 3. FUNGSI SENSOR SCROLL & MESIN TIK BERURUTAN
// ==========================================
function jalankanAnimasiScroll() {
    const elemenScroll = document.querySelectorAll('.show-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (!entry.target.classList.contains('is-visible')) {
                    entry.target.classList.add('is-visible');
                    mulaiKetikanBerurutan(entry.target);
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -35% 0px"
    });

    elemenScroll.forEach((el) => observer.observe(el));
}

async function mulaiKetikanBerurutan(slideTarget) {
    const teksKetikan = slideTarget.querySelectorAll('.typing-text');

    await new Promise(resolve => setTimeout(resolve, 3500));

    for (let i = 0; i < teksKetikan.length; i++) {
        const el = teksKetikan[i];
        const teksAsli = el.getAttribute('data-teks');

        if (teksAsli) {
            await ketikTeks(el, teksAsli);
            await new Promise(resolve => setTimeout(resolve, 400));
        }
    }
}

function ketikTeks(elemen, teks) {
    return new Promise(resolve => {
        let index = 0;
        elemen.innerHTML = '';

        function ketik() {
            if (index < teks.length) {
                elemen.innerHTML += teks.charAt(index);
                index++;
                setTimeout(ketik, 35);
            } else {
                elemen.classList.add('typing-done');
                resolve();
            }
        }

        ketik();
    });
}

// ==========================================
// 4. FUNGSI TOGGLE PLAY/PAUSE MUSIK (SPOTIFY STYLE)
// ==========================================
function toggleMusic() {
    const bgMusic = document.getElementById('bg-music');
    const iconPlay = document.getElementById('icon-play');
    const iconPause = document.getElementById('icon-pause');

    if (!bgMusic) return;

    if (bgMusic.paused) {
        bgMusic.play().catch(console.error);
        iconPlay.style.display = 'none';
        iconPause.style.display = 'block';
    } else {
        bgMusic.pause();
        iconPlay.style.display = 'block';
        iconPause.style.display = 'none';
    }
}

// ==========================================
// 5. FUNGSI MENYEMBUNYIKAN POP-UP MUSIK SAAT SCROLL
// ==========================================
function hideMusicPopup() {
    const musicPopup = document.getElementById('music-popup');
    const showMusicBtn = document.getElementById('show-music-btn');
    if (musicPopup) {
        musicPopup.classList.remove('show-music');
    }
    if (showMusicBtn) {
        showMusicBtn.classList.add('show-btn');
    }
}

function showMusicPopup() {
    const musicPopup = document.getElementById('music-popup');
    const showMusicBtn = document.getElementById('show-music-btn');
    if (musicPopup) {
        musicPopup.classList.add('show-music');
    }
    if (showMusicBtn) {
        showMusicBtn.classList.remove('show-btn');
    }
}

// Auto-hide pop-up musik saat user mulai scroll
(function () {
    let sudahDisembunyikan = false;

    window.addEventListener('scroll', function () {
        const musicPopup = document.getElementById('music-popup');

        // Hanya sembunyikan jika pop-up sedang tampil dan belum pernah disembunyikan oleh scroll
        if (!sudahDisembunyikan && musicPopup && musicPopup.classList.contains('show-music')) {
            hideMusicPopup();
            sudahDisembunyikan = true;
        }
    });

    // Reset flag saat pop-up ditampilkan kembali lewat tombol 🎵
    const originalShowMusicPopup = showMusicPopup;
    showMusicPopup = function () {
        sudahDisembunyikan = false;
        originalShowMusicPopup();
    };
    // Pasang ulang ke window agar onclick di HTML tetap berfungsi
    window.showMusicPopup = showMusicPopup;
})();

// ==========================================
// SCRATCH CARD (ERASER EFFECT) + GALLERY UNLOCK LOGIC
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const canvases = document.querySelectorAll('.scratch-canvas');
    const galleryScroll = document.querySelector('.gallery-scroll');
    const galleryHint = document.getElementById('gallery-hint');
    const gallerySlider = document.getElementById('gallery-slider');
    const gallerySliderThumb = document.getElementById('gallery-slider-thumb');

    const totalCanvases = canvases.length;
    const clearedSet = new Set();
    let galleryUnlocked = false;

    function updateSlider() {
        if (!gallerySliderThumb || !galleryScroll) return;
        const maxScroll = galleryScroll.scrollWidth - galleryScroll.clientWidth;
        if (maxScroll > 0) {
            const scrollPercent = galleryScroll.scrollLeft / maxScroll;
            const trackWidth = gallerySliderThumb.parentElement.clientWidth;
            const thumbWidth = gallerySliderThumb.clientWidth;
            const maxLeft = trackWidth - thumbWidth;
            gallerySliderThumb.style.left = (scrollPercent * maxLeft) + 'px';
        }
    }

    function scrollToCard(cardIndex) {
        if (!galleryScroll) return;
        const cards = galleryScroll.querySelectorAll('.scratch-card');
        if (cardIndex < cards.length) {
            const card = cards[cardIndex];
            // Hitung posisi scroll secara manual agar card berada di tengah container
            // Ini menghindari scrollIntoView yang bisa menggeser seluruh halaman di HP
            const containerWidth = galleryScroll.clientWidth;
            const cardLeft = card.offsetLeft;
            const cardWidth = card.offsetWidth;
            const targetScroll = cardLeft - (containerWidth / 2) + (cardWidth / 2);

            // Sementara aktifkan scroll agar bisa geser
            galleryScroll.style.overflowX = 'auto';
            galleryScroll.scrollTo({ left: targetScroll, behavior: 'smooth' });
            // Kunci lagi setelah scroll selesai
            setTimeout(() => {
                if (!galleryUnlocked) {
                    galleryScroll.style.overflowX = 'hidden';
                }
                updateSlider();
            }, 600);
        }
    }

    // Tampilkan slider dari awal
    if (gallerySlider) {
        gallerySlider.classList.add('slider-visible');
    }

    function checkCanvasCleared(canvas, index) {
        if (clearedSet.has(index)) return;

        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparentCount = 0;
        let sampledCount = 0;

        for (let i = 3; i < pixels.length; i += 8) {
            sampledCount++;
            if (pixels[i] === 0) transparentCount++;
        }

        const ratio = transparentCount / sampledCount;
        if (ratio > 0.45) {
            clearedSet.add(index);
            // Fade out sisa canvas
            canvas.style.transition = 'opacity 0.5s ease';
            canvas.style.opacity = '0';
            setTimeout(() => {
                canvas.style.pointerEvents = 'none';
            }, 500);

            // Update hint
            if (galleryHint) {
                galleryHint.textContent = '✨ Foto ' + clearedSet.size + ' dari ' + totalCanvases + ' terbuka ✨';
            }

            // Cek apakah semua sudah dibersihkan
            if (clearedSet.size >= totalCanvases) {
                // Semua selesai — unlock untuk geser bebas
                galleryUnlocked = true;
                if (galleryScroll) {
                    galleryScroll.classList.add('gallery-unlocked');
                    galleryScroll.style.overflowX = 'auto';
                    galleryScroll.style.touchAction = 'pan-x pan-y';
                    // Sync slider saat scroll bebas
                    galleryScroll.addEventListener('scroll', updateSlider);
                }
                if (galleryHint) {
                    galleryHint.textContent = 'Semua foto sudah terbuka! Geser kesamping untuk melihatnya';
                    galleryHint.classList.add('hint-unlocked');
                }
            } else {
                // Auto-scroll ke foto berikutnya
                setTimeout(() => {
                    scrollToCard(index + 1);
                }, 700);
            }
        }
    }

    canvases.forEach((canvas, index) => {
        const ctx = canvas.getContext('2d');
        let isDrawing = false;
        let brushRadius = 25;
        let drawMoveCount = 0;

        setTimeout(() => {
            canvas.width = 220;
            canvas.height = Math.round(220 * 16 / 9);

            ctx.fillStyle = '#0a0a0a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < 200; i++) {
                ctx.beginPath();
                ctx.arc(
                    Math.random() * canvas.width,
                    Math.random() * canvas.height,
                    Math.random() * 1.5,
                    0, Math.PI * 2
                );
                ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.8)' : 'rgba(255,182,193,0.8)';
                ctx.fill();
            }

            ctx.globalCompositeOperation = 'destination-out';

            const startPosition = (e) => {
                isDrawing = true;
                drawMoveCount = 0;
                draw(e);
            };

            const endPosition = () => {
                isDrawing = false;
                ctx.beginPath();
                // Cek setiap kali selesai menggosok
                checkCanvasCleared(canvas, index);
            };

            const draw = (e) => {
                if (!isDrawing) return;

                let clientX, clientY;
                if (e.type.includes('touch')) {
                    clientX = e.touches[0].clientX;
                    clientY = e.touches[0].clientY;
                } else {
                    clientX = e.clientX;
                    clientY = e.clientY;
                }

                const canvasRect = canvas.getBoundingClientRect();
                // Scale koordinat dari ukuran tampilan CSS ke ukuran internal canvas
                const scaleX = canvas.width / canvasRect.width;
                const scaleY = canvas.height / canvasRect.height;
                const x = (clientX - canvasRect.left) * scaleX;
                const y = (clientY - canvasRect.top) * scaleY;

                ctx.lineWidth = brushRadius * 2;
                ctx.lineCap = 'round';
                ctx.lineTo(x, y);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(x, y);

                // Juga cek selama menggosok setiap 15 gerakan
                drawMoveCount++;
                if (drawMoveCount % 15 === 0) {
                    checkCanvasCleared(canvas, index);
                }
            };

            canvas.addEventListener('mousedown', startPosition);
            canvas.addEventListener('mouseup', endPosition);
            canvas.addEventListener('mousemove', draw);
            canvas.addEventListener('mouseleave', endPosition);

            canvas.addEventListener('touchstart', startPosition, { passive: true });
            canvas.addEventListener('touchend', endPosition);
            canvas.addEventListener('touchmove', (e) => {
                if (isDrawing) e.preventDefault();
                draw(e);
            }, { passive: false });

        }, 500);
    });
});

// ==========================================
// FITUR TIUP LILIN 🎂 (Press & Hold)
// ==========================================
let holdTime = 0;
let holdInterval = null;
let holdCurrentStage = 0;
let holdListenersAttached = false;
let holdStartFn = null;
let holdStopFn = null;

const STAGE_1_DURATION = 6000;  // 6 detik untuk tahap 1
const STAGE_2_DURATION = 13000; // 13 detik total (7 detik tambahan) untuk tahap 2

function bukaHalamanLilin() {
    const candlePage = document.getElementById('candle-page');
    if (!candlePage) return;

    // Reset state
    holdTime = 0;
    holdCurrentStage = 0;
    holdListenersAttached = false;

    // Tampilkan halaman
    candlePage.classList.add('active');

    // Buat sparkle background
    buatSparkleBackground(candlePage);

    // Fade in
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            candlePage.classList.add('visible');
        });
    });
}

function tutupHalamanLilin() {
    const candlePage = document.getElementById('candle-page');
    const msg = document.getElementById('candle-message');
    const btn = document.getElementById('btn-mulai-tiup');
    const tapHint = document.getElementById('tap-hint');
    const flames = document.querySelectorAll('.candle-flame');
    const progressBar = document.getElementById('hold-progress-bar');
    const progressFill = document.getElementById('hold-progress-fill');
    const cakeContainer = document.querySelector('.cake-container');

    if (!candlePage) return;

    // Stop hold interval
    if (holdInterval) {
        clearInterval(holdInterval);
        holdInterval = null;
    }

    // Hentikan animasi kembang api agar hemat resource
    hentikanKembangApi();

    // Hapus event listeners
    hapusHoldListeners(candlePage);

    // Fade out
    candlePage.classList.remove('visible');

    setTimeout(() => {
        candlePage.classList.remove('active');

        // Reset semua state
        holdTime = 0;
        holdCurrentStage = 0;

        if (msg) {
            msg.textContent = '';
            msg.className = 'candle-message';
        }

        if (btn) btn.classList.remove('hidden-btn');

        if (tapHint) {
            tapHint.textContent = '';
            tapHint.className = 'tap-hint';
        }

        if (progressBar) progressBar.classList.remove('show-bar');
        if (progressFill) progressFill.style.width = '0%';
        if (cakeContainer) cakeContainer.classList.remove('holding', 'candles-out');

        // Reset api lilin
        flames.forEach(flame => {
            flame.classList.remove('blowing', 'dimming', 'extinguished');
            flame.style.animationDuration = '';
        });

        // Hapus sparkle elements
        const sparkles = candlePage.querySelectorAll('.candle-sparkle');
        sparkles.forEach(s => s.remove());
    }, 800);
}

function hapusHoldListeners(candlePage) {
    if (holdListenersAttached && holdStartFn && holdStopFn) {
        candlePage.removeEventListener('mousedown', holdStartFn);
        candlePage.removeEventListener('mouseup', holdStopFn);
        candlePage.removeEventListener('mouseleave', holdStopFn);
        candlePage.removeEventListener('touchstart', holdStartFn);
        candlePage.removeEventListener('touchend', holdStopFn);
        candlePage.removeEventListener('touchcancel', holdStopFn);
        holdListenersAttached = false;
    }
}

function buatSparkleBackground(container) {
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('candle-sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = (Math.random() * 3) + 's';
        sparkle.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        container.appendChild(sparkle);
    }
}

function mulaiTiupLilin() {
    const btn = document.getElementById('btn-mulai-tiup');
    const tapHint = document.getElementById('tap-hint');
    const candlePage = document.getElementById('candle-page');
    const progressBar = document.getElementById('hold-progress-bar');

    if (!btn || !candlePage) return;

    // Sembunyikan tombol
    btn.classList.add('hidden-btn');

    // Tampilkan progress bar & hint
    if (progressBar) progressBar.classList.add('show-bar');
    if (tapHint) {
        tapHint.textContent = 'Tekan dan tahan layar untuk meniup lilin';
        tapHint.className = 'tap-hint show-hint';
    }

    // Reset hold state
    holdTime = 0;
    holdCurrentStage = 0;

    // Setup hold event listeners
    holdStartFn = function (e) {
        // Jangan proses jika klik tombol kembali
        if (e.target.closest('.btn-back-candle')) return;
        // Jangan proses jika sudah selesai
        if (holdCurrentStage >= 3) return;

        e.preventDefault();
        startHolding();
    };

    holdStopFn = function () {
        if (holdCurrentStage >= 3) return;
        stopHolding();
    };

    candlePage.addEventListener('mousedown', holdStartFn);
    candlePage.addEventListener('mouseup', holdStopFn);
    candlePage.addEventListener('mouseleave', holdStopFn);
    candlePage.addEventListener('touchstart', holdStartFn, { passive: false });
    candlePage.addEventListener('touchend', holdStopFn);
    candlePage.addEventListener('touchcancel', holdStopFn);
    holdListenersAttached = true;
}

function startHolding() {
    const cakeContainer = document.querySelector('.cake-container');
    const tapHint = document.getElementById('tap-hint');

    if (cakeContainer) cakeContainer.classList.add('holding');
    if (tapHint) tapHint.className = 'tap-hint'; // Sembunyikan hint saat menekan

    // Jika belum masuk tahap 1, langsung masuk
    if (holdCurrentStage === 0) {
        holdCurrentStage = 1;
        tampilkanTahap1();
    }

    // Mulai interval untuk menambah holdTime
    if (holdInterval) clearInterval(holdInterval);
    holdInterval = setInterval(() => {
        holdTime += 50;
        updateProgress();
        cekTransisiTahap();
    }, 50);
}

function stopHolding() {
    const cakeContainer = document.querySelector('.cake-container');
    const tapHint = document.getElementById('tap-hint');

    if (cakeContainer) cakeContainer.classList.remove('holding');

    // Stop interval
    if (holdInterval) {
        clearInterval(holdInterval);
        holdInterval = null;
    }

    // Tampilkan hint untuk menekan lagi (jika belum selesai)
    if (holdCurrentStage > 0 && holdCurrentStage < 3 && tapHint) {
        tapHint.textContent = '🌬️ Tekan dan tahan lagi untuk melanjutkan';
        tapHint.className = 'tap-hint show-hint';
    }
}

function updateProgress() {
    const progressFill = document.getElementById('hold-progress-fill');
    if (!progressFill) return;

    const percent = Math.min((holdTime / STAGE_2_DURATION) * 100, 100);
    progressFill.style.width = percent + '%';
}

function cekTransisiTahap() {
    // Transisi dari tahap 1 ke tahap 2
    if (holdCurrentStage === 1 && holdTime >= STAGE_1_DURATION) {
        holdCurrentStage = 2;
        tampilkanTahap2();
    }

    // Transisi dari tahap 2 ke tahap 3 (selesai)
    if (holdCurrentStage === 2 && holdTime >= STAGE_2_DURATION) {
        holdCurrentStage = 3;
        stopHolding();
        tampilkanTahap3();
    }
}

function tampilkanTahap1() {
    const msg = document.getElementById('candle-message');
    const flames = document.querySelectorAll('.candle-flame');

    if (msg) {
        msg.textContent = 'Lilin mulai ditiup...';
        msg.className = 'candle-message show-msg';
    }

    // Api bergoyang lebih kencang tertiup angin tapi belum mati
    flames.forEach(flame => {
        flame.classList.add('blowing');
    });
}

function tampilkanTahap2() {
    const msg = document.getElementById('candle-message');
    const flames = document.querySelectorAll('.candle-flame');

    if (msg) {
        msg.className = 'candle-message'; // fade out dulu
        setTimeout(() => {
            msg.textContent = 'Make a wish, Berdoa dulu yaa.. ';
            msg.className = 'candle-message show-msg';
        }, 400);
    }

    // Api mulai redup
    flames.forEach(flame => {
        flame.classList.add('dimming');
    });
}

function tampilkanTahap3() {
    const msg = document.getElementById('candle-message');
    const tapHint = document.getElementById('tap-hint');
    const flames = document.querySelectorAll('.candle-flame');
    const candlePage = document.getElementById('candle-page');
    const progressBar = document.getElementById('hold-progress-bar');
    const cakeContainer = document.querySelector('.cake-container');

    // Sembunyikan hint & progress
    if (tapHint) {
        tapHint.textContent = '';
        tapHint.className = 'tap-hint';
    }
    if (progressBar) {
        setTimeout(() => { progressBar.classList.remove('show-bar'); }, 500);
    }

    // Fade out pesan sebelumnya
    if (msg) msg.className = 'candle-message';

    // Matikan api satu per satu
    flames.forEach((flame, index) => {
        setTimeout(() => {
            flame.classList.remove('blowing', 'dimming');
            flame.classList.add('extinguished');
        }, index * 400);
    });

    // Redupkan pantulan cahaya hangat lilin di sekitar kue
    setTimeout(() => {
        if (cakeContainer) cakeContainer.classList.add('candles-out');
    }, flames.length * 400);

    // Setelah semua api mati: luncurkan kembang api ringan + confetti secukupnya
    setTimeout(() => {
        mulaiKembangApi();
        buatConfetti();

        setTimeout(() => {
            if (msg) {
                msg.textContent = 'Semoga apa yang kamu doakan dan inginkan segera terlaksana yaa, Aamiin 🤍';
                msg.className = 'candle-message show-msg final-msg';
            }
        }, 550);
    }, flames.length * 400 + 450);

    // Hapus event listeners karena sudah selesai
    if (candlePage) hapusHoldListeners(candlePage);
}

// ==========================================
// KEMBANG API RINGAN & ANTI-LAG (2D CANVAS)
// ==========================================
let fwAnimationId = null;
let fwLaunchTimers = [];
let fwResizeHandler = null;

function hentikanKembangApi() {
    if (fwAnimationId) {
        cancelAnimationFrame(fwAnimationId);
        fwAnimationId = null;
    }
    fwLaunchTimers.forEach(t => clearTimeout(t));
    fwLaunchTimers = [];

    if (fwResizeHandler) {
        window.removeEventListener('resize', fwResizeHandler);
        fwResizeHandler = null;
    }

    const canvas = document.getElementById('fireworks-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

function mulaiKembangApi() {
    hentikanKembangApi();

    const canvas = document.getElementById('fireworks-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Batasi DPR maksimal 1.5 agar sangat ringan di layar HP resolusi tinggi
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let cw = window.innerWidth;
    let ch = window.innerHeight;

    function sesuaikanUkuranCanvas() {
        cw = window.innerWidth;
        ch = window.innerHeight;
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    sesuaikanUkuranCanvas();

    fwResizeHandler = sesuaikanUkuranCanvas;
    window.addEventListener('resize', fwResizeHandler);

    const palettes = [
        ['#ffb6c1', '#ff758c', '#fff0f5', '#ffd700'], // Baby Pink & Gold
        ['#ffd700', '#ffe999', '#ffffff', '#ff9ebb'], // Champagne Gold
        ['#d6b4fc', '#a58dff', '#ffb6d9', '#ffffff'], // Dreamy Lavender & Rose
        ['#8ef6e4', '#a8d8ff', '#ffffff', '#ffd6e8']  // Pastel Sky & Pearl
    ];

    const rockets = [];
    const sparks = [];
    const MAX_SPARKS = 180; // Batas partikel ketat agar selalu 60fps tanpa lag
    let semuaSudahMeluncur = false;

    function luncurkanRoket(xRatio, yTargetRatio, isHeart) {
        const startX = cw * xRatio;
        const startY = ch + 10;
        const targetY = ch * yTargetRatio;
        const colors = palettes[Math.floor(Math.random() * palettes.length)];

        rockets.push({
            x: startX,
            y: startY,
            prevX: startX,
            prevY: startY,
            vx: (Math.random() - 0.5) * 1.1,
            vy: -(7.5 + Math.random() * 2.2),
            targetY: targetY,
            color: colors[0],
            palette: colors,
            isHeart: Boolean(isHeart)
        });
    }

    function ledakkanRoket(r) {
        const count = r.isHeart ? 34 : 36;
        // Jika partikel hampir penuh, kurangi jumlah partikel baru
        const available = Math.max(12, Math.min(count, MAX_SPARKS - sparks.length));

        for (let i = 0; i < available; i++) {
            const color = r.palette[i % r.palette.length];
            let vx, vy;

            if (r.isHeart) {
                const t = (i / available) * Math.PI * 2;
                const scale = 0.19;
                vx = scale * 16 * Math.pow(Math.sin(t), 3);
                vy = -scale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            } else {
                const angle = (i / available) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
                const speed = (i % 2 === 0 ? 3.2 : 1.9) + Math.random() * 1.4;
                vx = Math.cos(angle) * speed;
                vy = Math.sin(angle) * speed;
            }

            sparks.push({
                x: r.x,
                y: r.y,
                prevX: r.x,
                prevY: r.y,
                vx: vx,
                vy: vy,
                alpha: 1,
                decay: 0.014 + Math.random() * 0.008,
                size: 1.7 + Math.random() * 1.1,
                color: color
            });
        }
    }

    // Jadwal peluncuran kembang api yang elegan & tidak berlebihan (~9.5 detik)
    const jadwal = [
        { delay: 0, x: 0.25, y: 0.26, heart: false },
        { delay: 350, x: 0.75, y: 0.24, heart: false },
        { delay: 1100, x: 0.50, y: 0.20, heart: true },
        { delay: 1900, x: 0.20, y: 0.32, heart: false },
        { delay: 2500, x: 0.80, y: 0.28, heart: false },
        { delay: 3400, x: 0.36, y: 0.22, heart: true },
        { delay: 4200, x: 0.66, y: 0.25, heart: false },
        { delay: 5100, x: 0.24, y: 0.24, heart: false },
        { delay: 5800, x: 0.76, y: 0.22, heart: true },
        { delay: 6800, x: 0.50, y: 0.18, heart: false },
        { delay: 7600, x: 0.32, y: 0.27, heart: false },
        { delay: 8200, x: 0.68, y: 0.25, heart: true }
    ];

    jadwal.forEach((item, idx) => {
        const timer = setTimeout(() => {
            luncurkanRoket(item.x, item.y, item.heart);
            if (idx === jadwal.length - 1) {
                semuaSudahMeluncur = true;
            }
        }, item.delay);
        fwLaunchTimers.push(timer);
    });

    function renderFrame() {
        // Pudarkan jejak frame sebelumnya secara transparan (tanpa shadowBlur agar ringan)
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
        ctx.fillRect(0, 0, cw, ch);

        // Additive blending membuat percikan bercahaya alami tanpa beban GPU
        ctx.globalCompositeOperation = 'lighter';

        // Update & gambar roket peluncur
        for (let i = rockets.length - 1; i >= 0; i--) {
            const r = rockets[i];
            r.prevX = r.x;
            r.prevY = r.y;
            r.x += r.vx;
            r.y += r.vy;
            r.vy += 0.09; // gravitasi ringan saat naik

            ctx.beginPath();
            ctx.moveTo(r.prevX, r.prevY);
            ctx.lineTo(r.x, r.y);
            ctx.strokeStyle = r.color;
            ctx.lineWidth = 2.2;
            ctx.lineCap = 'round';
            ctx.stroke();

            if (r.y <= r.targetY || r.vy >= -1) {
                ledakkanRoket(r);
                rockets.splice(i, 1);
            }
        }

        // Update & gambar percikan kembang api
        for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.prevX = s.x;
            s.prevY = s.y;
            s.vx *= 0.965; // hambatan udara halus
            s.vy *= 0.965;
            s.vy += 0.045; // gravitasi turun perlahan
            s.x += s.vx;
            s.y += s.vy;
            s.alpha -= s.decay;

            if (s.alpha <= 0.02) {
                sparks.splice(i, 1);
                continue;
            }

            ctx.globalAlpha = s.alpha;
            ctx.beginPath();
            ctx.moveTo(s.prevX, s.prevY);
            ctx.lineTo(s.x, s.y);
            ctx.strokeStyle = s.color;
            ctx.lineWidth = s.size;
            ctx.lineCap = 'round';
            ctx.stroke();
        }

        ctx.globalAlpha = 1;

        // Matikan loop otomatis setelah semua kembang api selesai padam
        if (semuaSudahMeluncur && rockets.length === 0 && sparks.length === 0) {
            ctx.clearRect(0, 0, cw, ch);
            fwAnimationId = null;
            return;
        }

        fwAnimationId = requestAnimationFrame(renderFrame);
    }

    fwAnimationId = requestAnimationFrame(renderFrame);
}

function buatConfetti() {
    const colors = [
        '#ff6b81', '#ffb6c1', '#a55eea', '#ffd700',
        '#ff9ff3', '#ffffff', '#ff7eb3', '#c56cf0'
    ];
    const shapes = ['circle', 'rect', 'heart', 'ribbon'];
    const animStyles = ['', 'confetti-swirl'];

    // Jumlah elemen DOM confetti dikurangi agar berpadu mulus dengan kembang api tanpa lag
    function burstWave(count, delayBase) {
        const fragment = document.createDocumentFragment();
        const created = [];

        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti-piece');

            const color = colors[Math.floor(Math.random() * colors.length)];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            const animStyle = animStyles[Math.floor(Math.random() * animStyles.length)];
            const size = 5 + Math.random() * 8;

            if (animStyle) confetti.classList.add(animStyle);

            if (shape === 'heart') {
                confetti.classList.add('confetti-heart');
                confetti.textContent = '💖';
                confetti.style.fontSize = (9 + Math.random() * 6) + 'px';
            } else if (shape === 'ribbon') {
                confetti.classList.add('confetti-ribbon');
                confetti.style.width = (3 + Math.random() * 3) + 'px';
                confetti.style.height = (12 + Math.random() * 10) + 'px';
                confetti.style.background = color;
                confetti.style.borderRadius = '1px';
            } else if (shape === 'rect') {
                confetti.style.width = size + 'px';
                confetti.style.height = (size * 0.5) + 'px';
                confetti.style.background = color;
                confetti.style.borderRadius = '2px';
            } else {
                confetti.style.width = size + 'px';
                confetti.style.height = size + 'px';
                confetti.style.background = color;
                confetti.style.borderRadius = '50%';
            }

            confetti.style.left = (5 + Math.random() * 90) + 'vw';
            confetti.style.top = '-15px';
            confetti.style.animationDuration = (2.6 + Math.random() * 2.4) + 's';
            confetti.style.animationDelay = (delayBase + Math.random() * 1.0) + 's';

            fragment.appendChild(confetti);
            created.push(confetti);
        }

        document.body.appendChild(fragment);
        setTimeout(() => {
            created.forEach(el => el.remove());
        }, 6500);
    }

    burstWave(28, 0);
    setTimeout(() => burstWave(22, 0), 1100);
}

// ==========================================
// FITUR "A LETTER FOR U" (BOTOL KACA & SURAT)
// ==========================================
let sedangAnimasiSurat = false;

function munculkanPartikelBotol() {
    const container = document.getElementById('bottle-pop-sparkles');
    if (!container) return;
    container.innerHTML = '';

    const items = ['✨', '♡', '🌸', '✨', '💕', '✦', '🤍', '✨'];
    items.forEach((simbol, idx) => {
        const span = document.createElement('span');
        span.className = 'pop-sparkle-item';
        span.textContent = simbol;

        const angle = (-150 + (idx / (items.length - 1)) * 120) * (Math.PI / 180);
        const distance = 45 + Math.random() * 45;
        const tx = Math.round(Math.cos(angle) * distance) + 'px';
        const ty = Math.round(Math.sin(angle) * distance - 25) + 'px';
        const rot = Math.round(-40 + Math.random() * 80) + 'deg';

        span.style.setProperty('--tx', tx);
        span.style.setProperty('--ty', ty);
        span.style.setProperty('--rot', rot);
        span.style.animationDelay = (idx * 35) + 'ms';

        container.appendChild(span);
    });
}

function bukaSuratBotol() {
    if (sedangAnimasiSurat) return;
    sedangAnimasiSurat = true;

    const bottleStage = document.getElementById('bottle-stage');
    const bottleScene = document.getElementById('bottle-scene');
    const bottleCork = document.getElementById('bottle-cork');
    const rolledScroll = document.getElementById('rolled-scroll');
    const bottleHint = document.getElementById('bottle-hint');
    const letterWrapper = document.getElementById('letter-paper-wrapper');

    if (!bottleStage || !bottleScene || !bottleCork || !rolledScroll || !letterWrapper) {
        sedangAnimasiSurat = false;
        return;
    }

    // 1. Botol bergoyang lembut & sembunyikan teks petunjuk
    if (bottleHint) bottleHint.style.opacity = '0';
    bottleScene.classList.add('opening-wiggle');
    rolledScroll.classList.add('scroll-straighten');

    // 2. Tutup botol terbuka (pop!) disertai partikel kecil
    setTimeout(() => {
        bottleCork.classList.add('cork-popped');
        munculkanPartikelBotol();
    }, 320);

    // 3. Gulungan surat meluncur keluar dari leher botol
    setTimeout(() => {
        rolledScroll.classList.remove('scroll-straighten');
        rolledScroll.classList.add('scroll-rising');
    }, 820);

    // 4. Botol memudar halus, lalu gulungan surat mulai terbuka perlahan
    setTimeout(() => {
        bottleStage.classList.add('bottle-hiding');
    }, 1500);

    setTimeout(() => {
        bottleStage.style.display = 'none';
        letterWrapper.style.display = 'block';

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                letterWrapper.classList.add('visible');

                // Buka gulungan surat secara perlahan setelah muncul
                setTimeout(() => {
                    letterWrapper.classList.add('unrolled');
                    sedangAnimasiSurat = false;
                }, 180);
            });
        });
    }, 1980);
}

function tutupSuratBotol() {
    if (sedangAnimasiSurat) return;
    sedangAnimasiSurat = true;

    const bottleStage = document.getElementById('bottle-stage');
    const bottleScene = document.getElementById('bottle-scene');
    const bottleCork = document.getElementById('bottle-cork');
    const rolledScroll = document.getElementById('rolled-scroll');
    const bottleHint = document.getElementById('bottle-hint');
    const letterWrapper = document.getElementById('letter-paper-wrapper');

    if (!bottleStage || !letterWrapper) {
        sedangAnimasiSurat = false;
        return;
    }

    // Gulung kembali surat secara perlahan terlebih dahulu
    letterWrapper.classList.remove('unrolled');

    setTimeout(() => {
        letterWrapper.classList.remove('visible');
    }, 1450);

    setTimeout(() => {
        letterWrapper.style.display = 'none';

        // Reset kondisi botol ke awal
        if (bottleScene) bottleScene.classList.remove('opening-wiggle');
        if (bottleCork) bottleCork.classList.remove('cork-popped');
        if (rolledScroll) rolledScroll.classList.remove('scroll-straighten', 'scroll-rising');
        if (bottleHint) bottleHint.style.opacity = '';

        bottleStage.style.display = 'flex';
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                bottleStage.classList.remove('bottle-hiding');
                sedangAnimasiSurat = false;
            });
        });
    }, 1900);
}

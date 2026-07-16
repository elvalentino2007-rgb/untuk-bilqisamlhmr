/**
 * Website Ulang Tahun Premium "Midnight Elegance Birthday"
 * Khusus untuk: Bilqis Amelia Humairah
 * Pengirim: Ikhsan
 * Tahun: 2026
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // INITIALIZATION & GLOBAL MANAGEMENT VARIABLES
    // ==========================================================================
    const state = {
        isMusicPlaying: false,
        currentScene: 'loadingScene',
        letterParagraphs: [
            "Dear Bilqis Amelia Humairah,",
            "Selamat ulang tahun untuk seseorang yang hari ini sedang membuka lembaran baru dalam hidupnya.",
            "Hari ini usiamu resmi bertambah menjadi 23 tahun. Semoga setiap langkah yang kamu ambil di usia baru ini selalu dipenuhi keberanian, kesehatan, kebahagiaan, dan hal-hal baik yang selama ini kamu harapkan.",
            "Jujur saja, awalnya aku tidak pernah menyangka kalau seseorang yang bahkan belum pernah kutemui secara langsung bisa meninggalkan kesan yang begitu hangat. Kita memang dipertemukan lewat layar, dipisahkan oleh jarak, dan mungkin hanya saling mengenal lewat obrolan. Tapi ternyata, kadang sebuah pertemuan tidak harus terjadi secara langsung untuk bisa terasa berarti.",
            "Terima kasih karena sudah menjadi dirimu sendiri. Terima kasih sudah berbagi cerita, tawa, dan waktu, meski semuanya hanya lewat pesan-pesan sederhana. Mungkin bagimu itu hal biasa, tapi tanpa sadar ada beberapa hari yang terasa lebih menyenangkan karena ada kabar darimu.",
            "Aku tahu hidup tidak selalu berjalan sesuai keinginan. Akan ada hari ketika semuanya terasa melelahkan, akan ada mimpi yang membutuhkan waktu lebih lama untuk diraih, dan akan ada saat-saat di mana kamu mungkin meragukan dirimu sendiri. Tapi aku berharap, seberat apa pun harimu nanti, kamu tetap ingat kalau kamu adalah seseorang yang pantas mendapatkan banyak hal baik.",
            "Di usia ke-23 ini, semoga semua doa yang selama ini hanya kamu simpan dalam diam perlahan menemukan jalannya untuk menjadi nyata. Semoga setiap air mata yang pernah jatuh digantikan dengan senyuman yang jauh lebih indah. Semoga setiap langkahmu selalu dipertemukan dengan orang-orang yang tulus menyayangimu.",
            "Kalau boleh jujur sedikit, ada satu hal yang selalu membuatku kagum. Bukan karena kamu harus menjadi sempurna, tapi karena caramu menjadi dirimu sendiri sudah cukup membuat orang lain merasa nyaman. Itu adalah hal yang sederhana, tapi tidak semua orang memilikinya.",
            "Aku tidak tahu apa yang akan terjadi di masa depan. Aku juga tidak tahu sejauh apa cerita kita akan berjalan. Tapi kalau ada satu hal yang bisa kupastikan, aku benar-benar berharap kamu selalu bahagia. Entah nanti siapa yang akan menemanimu, di mana pun kamu berada, semoga kamu selalu diperlakukan dengan baik, dihargai, dan dicintai sebagaimana kamu pantas mendapatkannya.",
            "Dan... kalau suatu hari nanti semesta mempertemukan kita secara langsung, semoga itu terjadi di waktu yang tepat, saat kita sama-sama membawa versi terbaik dari diri kita. Kalau pun tidak, aku tetap bersyukur pernah mengenal seseorang sebaik kamu.",
            "Terima kasih sudah menjadi bagian kecil dari hari-hariku, meskipun mungkin kamu tidak pernah benar-benar menyadarinya.",
            "Hari ini adalah harimu.",
            "Jangan terlalu banyak memikirkan hal-hal yang membuatmu sedih.",
            "Tersenyumlah lebih sering.",
            "Rayakan setiap pencapaianmu, sekecil apa pun itu.",
            "Dan jangan pernah berhenti percaya bahwa masih banyak hal indah yang sedang menunggumu di depan.",
            "Happy 23rd Birthday, Bilqis Amelia Humairah.",
            "Semoga tahun ini menjadi tahun yang penuh cerita baik, penuh tawa, dan penuh kejutan yang membahagiakan.",
            "Tetaplah menjadi Bilqis yang hangat, baik, dan apa adanya. Karena mungkin kamu tidak sadar, menjadi dirimu sendiri saja sudah cukup membuat seseorang diam-diam merasa bersyukur pernah mengenalmu.",
            "With all my warm wishes,",
            "Ikhsan"
        ]
    };

    // DOM References
    const musicControlBtn = document.getElementById("musicControlBtn");
    const playIcon = musicControlBtn.querySelector(".play-icon");
    const pauseIcon = musicControlBtn.querySelector(".pause-icon");
    const starsContainer = document.getElementById("starsContainer");

    // ==========================================================================
    // AMBIENCE SCENE GENERATORS (Stars, Mouse Lights)
    // ==========================================================================
    function generateDynamicStars() {
        const totalStars = window.innerWidth < 768 ? 60 : 130;
        for (let i = 0; i < totalStars; i++) {
            const star = document.createElement("div");
            star.classList.add("star");
            
            const size = Math.random() * 2 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.top = `${Math.random() * 100}vh`;
            star.style.left = `${Math.random() * 100}vw`;
            star.style.animationDuration = `${Math.random() * 3 + 2}s`;
            star.style.animationDelay = `${Math.random() * 2}s`;
            
            starsContainer.appendChild(star);
        }
    }
    generateDynamicStars();

    const glowCanvas = document.getElementById("glowCanvas");
    const gCtx = glowCanvas.getContext("2d");
    let mouse = { x: -1000, y: -1000 };

    function resizeGlowCanvas() {
        glowCanvas.width = window.innerWidth;
        glowCanvas.height = window.innerHeight;
    }
    resizeGlowCanvas();
    window.addEventListener("resize", resizeGlowCanvas);

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    function drawMouseGlow() {
        gCtx.clearRect(0, 0, glowCanvas.width, glowCanvas.height);
        if (mouse.x > -500) {
            const gradient = gCtx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 120);
            gradient.addColorStop(0, 'rgba(168, 85, 247, 0.08)');
            gradient.addColorStop(1, 'transparent');
            gCtx.fillStyle = gradient;
            gCtx.beginPath();
            gCtx.arc(mouse.x, mouse.y, 120, 0, Math.PI * 2);
            gCtx.fill();
        }
        requestAnimationFrame(drawMouseGlow);
    }
    drawMouseGlow();

    // ==========================================================================
    // CINEMATIC TRANSITION SYSTEM
    // ==========================================================================
    function switchScene(currentId, nextId) {
        const currentScene = document.getElementById(currentId);
        const nextScene = document.getElementById(nextId);

        currentScene.classList.remove("active-scene");
        currentScene.classList.add("hidden-scene");

        setTimeout(() => {
            currentScene.classList.add("hidden");
            nextScene.classList.remove("hidden");
            nextScene.offsetHeight; 
            nextScene.classList.remove("hidden-scene");
            nextScene.classList.add("active-scene");
            state.currentScene = nextId;
        }, 1000);
    }

    // ==========================================================================
    // AUDIO INTERACTIVE CODE ENGINE (Web Audio API)
    // ==========================================================================
    let audioCtx = null;
    let audioInterval = null;

    function initAmbientMusic() {
        if (audioCtx) return;
        
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        const masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.08, audioCtx.currentTime); 
        masterGain.connect(audioCtx.destination);

        const delay = audioCtx.createDelay();
        delay.delayTime.value = 0.6;
        const delayGain = audioCtx.createGain();
        delayGain.gain.value = 0.35;

        delay.connect(delayGain);
        delayGain.connect(delay);
        delayGain.connect(masterGain);

        const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25]; 
        const chords = [
            [130.81, 196.00, 329.63], 
            [146.83, 220.00, 349.23], 
            [164.81, 246.94, 329.63], 
            [196.00, 293.66, 392.00]  
        ];

        let chordIndex = 0;

        audioInterval = setInterval(() => {
            if (!state.isMusicPlaying) return;

            const now = audioCtx.currentTime;

            if (Math.random() > 0.7) {
                const currentChord = chords[chordIndex];
                currentChord.forEach(freq => {
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    
                    osc.type = 'sine'; 
                    osc.frequency.setValueAtTime(freq, now);
                    
                    gain.gain.setValueAtTime(0, now);
                    gain.gain.linearRampToValueAtTime(0.04, now + 1.5);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.0);
                    
                    osc.connect(gain);
                    gain.connect(masterGain);
                    osc.start(now);
                    osc.stop(now + 5.0);
                });
                chordIndex = (chordIndex + 1) % chords.length;
            }

            if (Math.random() > 0.4) {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                
                osc.type = Math.random() > 0.5 ? 'triangle' : 'sine';
                
                const randomNote = notes[Math.floor(Math.random() * notes.length)];
                osc.frequency.setValueAtTime(randomNote, now);
                
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
                
                osc.connect(gain);
                gain.connect(masterGain);
                gain.connect(delay); 
                
                osc.start(now);
                osc.stop(now + 2.5);
            }
        }, 800); 
    }

    function toggleMusic(forcePlay = null) {
        const shouldPlay = forcePlay !== null ? forcePlay : !state.isMusicPlaying;
        
        if (shouldPlay) {
            initAmbientMusic();
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            state.isMusicPlaying = true;
            playIcon.classList.add("hidden");
            pauseIcon.classList.remove("hidden");
        } else {
            if (audioCtx && audioCtx.state === 'running') {
                audioCtx.suspend();
            }
            state.isMusicPlaying = false;
            playIcon.classList.remove("hidden");
            pauseIcon.classList.add("hidden");
        }
    }

    // NEW FIXED ENGINE: Hancurkan audio total saat user keluar/tutup aplikasi/tab
    function stopAndDestroyAudio() {
        state.isMusicPlaying = false;
        if (audioInterval) {
            clearInterval(audioInterval);
            audioInterval = null;
        }
        if (audioCtx) {
            audioCtx.close();
            audioCtx = null;
        }
    }

    // Pasang pelindung keluar sistem agar suara langsung mati saat tertutup
    window.addEventListener("beforeunload", stopAndDestroyAudio);
    window.addEventListener("pagehide", stopAndDestroyAudio);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            if (audioCtx && audioCtx.state === 'running') {
                audioCtx.suspend();
            }
        } else {
            if (state.isMusicPlaying && audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
        }
    });

    musicControlBtn.addEventListener("click", () => toggleMusic());

    // ==========================================================================
    // SCENE 1: LOADING & TIMER COUNTDOWN
    // ==========================================================================
    setTimeout(() => {
        const loadingWrapper = document.getElementById("loadingWrapper");
        const countdownWrapper = document.getElementById("countdownWrapper");
        
        loadingWrapper.classList.add("hidden");
        countdownWrapper.classList.remove("hidden");
        
        runCountdownCycle();
    }, 2500);

    function runCountdownCycle() {
        const countNumEl = document.getElementById("countdownNum");
        let count = 3;
        
        const interval = setInterval(() => {
            count--;
            if (count > 0) {
                countNumEl.textContent = count;
            } else {
                clearInterval(interval);
                toggleMusic(true); 
                switchScene("loadingScene", "openingScene");
            }
        }, 1000);
    }

    // ==========================================================================
    // SCENE 2: OPENING TO SCENE 3: AGE TRANSITION
    // ==========================================================================
    document.getElementById("startTransitionBtn").addEventListener("click", () => {
        toggleMusic(true);
        switchScene("openingScene", "ageScene");
        setTimeout(executeAgeDestructionChain, 1500);
    });

    function executeAgeDestructionChain() {
        const ageBox = document.getElementById("ageNumberBox");
        const subText = document.getElementById("ageSubText");
        const nextBtn = document.getElementById("toGiftBtn");
        
        ageBox.classList.add("shake-anim");

        setTimeout(() => {
            ageBox.classList.remove("shake-anim");
            ageBox.style.transform = "scale(0.1)";
            ageBox.style.opacity = "0";
            ageBox.style.filter = "blur(10px)";
            
            createGoldSparkleExplosion(window.innerWidth / 2, window.innerHeight / 2);
            
            setTimeout(() => {
                ageBox.textContent = "23";
                ageBox.style.transform = "scale(1.2)";
                ageBox.style.opacity = "1";
                ageBox.style.color = "var(--gold)";
                ageBox.style.filter = "blur(0px)";
                ageBox.style.textShadow = "0 0 30px var(--gold)";
                
                subText.classList.remove("hidden");
                nextBtn.classList.remove("hidden");
            }, 500);
        }, 1800);
    }

    function createGoldSparkleExplosion(x, y) {
        for (let i = 0; i < 40; i++) {
            const p = document.createElement("div");
            p.style.position = "fixed";
            p.style.left = `${x}px`;
            p.style.top = `${y}px`;
            p.style.width = `${Math.random() * 6 + 3}px`;
            p.style.height = p.style.width;
            p.style.backgroundColor = Math.random() > 0.5 ? "var(--gold)" : "var(--light-purple)";
            p.style.borderRadius = "50%";
            p.style.pointerEvents = "none";
            p.style.zIndex = "99";
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 8 + 4;
            const dx = Math.cos(angle) * velocity;
            const dy = Math.sin(angle) * velocity;
            
            document.body.appendChild(p);
            
            let opacity = 1;
            let px = x;
            let py = y;
            
            const anim = setInterval(() => {
                px += dx;
                py += dy;
                opacity -= 0.02;
                p.style.left = `${px}px`;
                p.style.top = `${py}px`;
                p.style.opacity = opacity;
                
                if (opacity <= 0) {
                    clearInterval(anim);
                    p.remove();
                }
            }, 16);
        }
    }

    // ==========================================================================
    // SCENE 3 TO SCENE 4: GIFT BOX PROCESSSING
    // ==========================================================================
    document.getElementById("toGiftBtn").addEventListener("click", () => {
        switchScene("ageScene", "giftScene");
    });

    document.getElementById("openGiftBtn").addEventListener("click", () => {
        const giftBox = document.getElementById("mainGiftBox");
        giftBox.classList.add("open");
        
        createGoldSparkleExplosion(window.innerWidth / 2, window.innerHeight / 2 - 50);
        
        setTimeout(() => {
            switchScene("giftScene", "letterScene");
            setTimeout(startLetterTypingEngine, 800);
        }, 1200);
    });

    // ==========================================================================
    // SCENE 5: EMOTIONAL TYPING ENGINE
    // ==========================================================================
    function startLetterTypingEngine() {
        const container = document.getElementById("letterContent");
        let currentParagraphIndex = 0;

        function typeNextParagraph() {
            if (currentParagraphIndex >= state.letterParagraphs.length) {
                document.getElementById("letterFooter").classList.remove("hidden");
                return;
            }

            const pText = state.letterParagraphs[currentParagraphIndex];
            const pEl = document.createElement("p");
            pEl.classList.add("letter-paragraph");
            container.appendChild(pEl);
            
            container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });

            let charIndex = 0;
            const cursor = document.createElement("span");
            cursor.classList.add("cursor");
            pEl.appendChild(cursor);

            function typeChar() {
                if (charIndex < pText.length) {
                    cursor.insertAdjacentText('beforebegin', pText[charIndex]);
                    charIndex++;
                    const naturalSpeed = Math.random() * 30 + 25; 
                    setTimeout(typeChar, naturalSpeed);
                } else {
                    setTimeout(() => {
                        cursor.remove();
                        currentParagraphIndex++;
                        setTimeout(typeNextParagraph, 1000);
                    }, 1000);
                }
            }
            typeChar();
        }
        typeNextParagraph();
    }

    // ==========================================================================
    // SCENE 6: MEMORIES GALLERY & INTERSECTION OBSERVER
    // ==========================================================================
    const memoriesScene = document.getElementById("memoriesScene");

    document.getElementById("toMemoriesBtn").addEventListener("click", () => {
        switchScene("letterScene", "memoriesScene");
        initializeLazyLoadGalleryEngine();
    });

    function initializeLazyLoadGalleryEngine() {
        const items = document.querySelectorAll(".gallery-item");
        
        const observerOptions = {
            root: memoriesScene,
            threshold: 0.25
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    
                    const img = entry.target.querySelector("img");
                    if (img && img.getAttribute("data-src")) {
                        img.src = img.getAttribute("data-src");
                        img.removeAttribute("data-src");
                    }
                    
                    if (entry.target === items[items.length - 1]) {
                        setTimeout(() => {
                            document.getElementById("memoriesFooter").classList.remove("hidden");
                        }, 2000);
                    }
                }
            });
        }, observerOptions);

        items.forEach(item => observer.observe(item));
    }

    const lightbox = document.getElementById("photoLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    
    document.querySelectorAll(".photo-wrapper").forEach(wrapper => {
        wrapper.addEventListener("click", () => {
            const img = wrapper.querySelector("img");
            if(img && img.src) {
                lightboxImg.src = img.src;
                lightbox.classList.add("active");
            }
        });
    });

    document.getElementById("lightboxClose").addEventListener("click", () => {
        lightbox.classList.remove("active");
    });
    lightbox.addEventListener("click", (e) => {
        if (e.target !== lightboxImg) lightbox.classList.remove("active");
    });

    // ==========================================================================
    // SCENE 7: PREMIUM BIRTHDAY CAKE & FLAME BLOWING INTERACTION
    // ==========================================================================
    document.getElementById("toCakeBtn").addEventListener("click", () => {
        document.querySelector(".aurora-bg").classList.add("aurora-intense");
        switchScene("memoriesScene", "cakeScene");
    });

    document.getElementById("blowCandleBtn").addEventListener("click", () => {
        const flame = document.getElementById("candleFlame");
        const glow = document.getElementById("candleGlow");
        const smoke = document.getElementById("candleSmoke");
        const instr = document.getElementById("wishInstruction");

        flame.style.transform = "scale(0)";
        glow.style.opacity = "0";
        
        setTimeout(() => {
            flame.classList.add("hidden");
            smoke.classList.remove("hidden");
            instr.textContent = "Your wish is heading to the stars...";
            
            document.getElementById("cakeScene").style.backgroundColor = "rgba(0,0,0,0.7)";
            
            setTimeout(() => {
                switchScene("cakeScene", "finaleScene");
                setTimeout(startGrandFinaleFireworksEngine, 500);
            }, 2000);
        }, 600);
    });

    // ==========================================================================
    // SCENE 8: GRAND FINALE HIGH-PERFORMANCE CANVAS FIREWORKS
    // ==========================================================================
    const fCanvas = document.getElementById("fireworksCanvas");
    const fCtx = fCanvas.getContext("2d");
    let fireworksArray = [];
    let particleArray = [];
    let confettiArray = [];
    let launchTimer = 0;
    let fireworksActive = true;

    function resizeFireworksCanvas() {
        fCanvas.width = window.innerWidth;
        fCanvas.height = window.innerHeight;
    }

    class FireworkRocket {
        constructor() {
            this.x = Math.random() * fCanvas.width;
            this.y = fCanvas.height;
            this.targetY = Math.random() * (fCanvas.height * 0.5) + fCanvas.height * 0.1;
            this.speed = Math.random() * 4 + 7;
            this.color = ["#FFD166", "#7C3AED", "#FFFFFF", "#60A5FA"][Math.floor(Math.random() * 4)];
            this.type = Math.random() > 0.75 ? (Math.random() > 0.5 ? 'heart' : 'star') : 'normal';
        }
        update() {
            this.y -= this.speed;
        }
        draw() {
            fCtx.fillStyle = this.color;
            fCtx.beginPath();
            fCtx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            fCtx.fill();
        }
    }

    class BlastParticle {
        constructor(x, y, color, angle, speed) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.dx = Math.cos(angle) * speed;
            this.dy = Math.sin(angle) * speed;
            this.gravity = 0.06;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.015;
            this.size = Math.random() * 2.5 + 1;
        }
        update() {
            this.dx *= 0.98;
            this.dy *= 0.98;
            this.dy += this.gravity;
            this.x += this.dx;
            this.y += this.dy;
            this.alpha -= this.decay;
        }
        draw() {
            fCtx.save();
            fCtx.globalAlpha = this.alpha;
            fCtx.fillStyle = this.color;
            fCtx.beginPath();
            fCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            fCtx.fill();
            fCtx.restore();
        }
    }

    class FallingConfetti {
        constructor() {
            this.x = Math.random() * fCanvas.width;
            this.y = Math.random() * -fCanvas.height;
            this.size = Math.random() * 5 + 4;
            this.color = ["#FFD166", "#7C3AED", "#A855F7", "#FFFFFF"][Math.floor(Math.random() * 4)];
            this.speedY = Math.random() * 1.5 + 1;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 2 - 1;
        }
        update() {
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            if (this.y > fCanvas.height) {
                this.y = -20;
                this.x = Math.random() * fCanvas.width;
            }
        }
        draw() {
            fCtx.save();
            fCtx.translate(this.x, this.y);
            fCtx.rotate(this.rotation * Math.PI / 180);
            fCtx.fillStyle = this.color;
            fCtx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            fCtx.restore();
        }
    }

    function triggerExplosionBurst(x, y, color, type) {
        const count = type === 'normal' ? 60 : 80;
        
        if (type === 'heart') {
            for (let i = 0; i < count; i++) {
                const t = Math.PI * 2 * (i / count);
                const ex = 16 * Math.pow(Math.sin(t), 3);
                const ey = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
                const speedMod = Math.random() * 0.4 + 0.8;
                
                const particle = new BlastParticle(x, y, "#EF4444", 0, 0);
                particle.dx = ex * 0.25 * speedMod;
                particle.dy = ey * 0.25 * speedMod;
                particleArray.push(particle);
            }
        } else if (type === 'star') {
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 / count) * i;
                const speed = (i % 2 === 0 ? 5 : 2.5) * (Math.random() * 0.3 + 0.9);
                particleArray.push(new BlastParticle(x, y, "var(--gold)", angle, speed));
            }
        } else {
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 6 + 1;
                particleArray.push(new BlastParticle(x, y, color, angle, speed));
            }
        }
    }

    function startGrandFinaleFireworksEngine() {
        resizeFireworksCanvas();
        window.addEventListener("resize", resizeFireworksCanvas);
        
        for (let i = 0; i < 70; i++) {
            confettiArray.push(new FallingConfetti());
        }

        const runLoop = () => {
            if (!audioCtx) return; // Jika dihancurkan, hentikan animasi canvas loop
            
            fCtx.fillStyle = "rgba(5, 8, 22, 0.15)";
            fCtx.fillRect(0, 0, fCanvas.width, fCanvas.height);

            confettiArray.forEach(c => { c.update(); c.draw(); });

            if (fireworksActive) {
                launchTimer++;
                if (launchTimer % 25 === 0) {
                    fireworksArray.push(new FireworkRocket());
                }
            }

            for (let i = fireworksArray.length - 1; i >= 0; i--) {
                let r = fireworksArray[i];
                r.update();
                r.draw();

                if (r.y <= r.targetY) {
                    triggerExplosionBurst(r.x, r.y, r.color, r.type);
                    fireworksArray.splice(i, 1);
                }
            }

            for (let i = particleArray.length - 1; i >= 0; i--) {
                let p = particleArray[i];
                p.update();
                p.draw();

                if (p.alpha <= 0) {
                    particleArray.splice(i, 1);
                }
            }

            requestAnimationFrame(runLoop);
        };

        runLoop();

        setTimeout(() => {
            fireworksActive = false;
        }, 12000);
    }
});
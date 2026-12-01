    tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'cream': '#FAF7F2',
                        'soft-rose': '#E2B6B1',
                        'deep-rose': '#9E6B65',
                        'gold': '#C5A374',
                        'text-main': '#3D2B29'
                    },
                    fontFamily: {
                        serif: ['"Cormorant Garamond"', 'serif'],
                        sans: ['Inter', 'sans-serif']
                    }
                }
            }
        }
        

        // --- 1. Falling Petal Canvas Background Effect ---
        const canvas = document.getElementById('petal-canvas');
        const ctx = canvas.getContext('2d');
        let petals = [];

        function initCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', initCanvas);
        initCanvas();

        class Petal {
            constructor() { this.init(); }
            init() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * -canvas.height;
                this.w = Math.random() * 15 + 5;
                this.h = this.w * 0.8;
                this.opacity = Math.random() * 0.5 + 0.2;
                this.speed = Math.random() * 1 + 0.5;
                this.rotation = Math.random() * 360;
                this.spin = Math.random() * 2 - 1;
            }
            draw() {
                this.y += this.speed;
                this.rotation += this.spin;
                if (this.y > canvas.height) this.init();
                
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation * Math.PI / 180);
                ctx.beginPath();
                ctx.ellipse(0, 0, this.w, this.h, 0, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(226, 182, 177, ${this.opacity})`;
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < 50; i++) petals.push(new Petal());

        function animatePetals() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(p => p.draw());
            requestAnimationFrame(animatePetals);
        }
        animatePetals();

        // --- 2. Adventure Invitation Stage Transitions ---
        function openMoreDetailsModal() {
            document.getElementById('details-modal').style.display = 'flex';
        }

        function closeDetailsModal() {
            document.getElementById('details-modal').style.display = 'none';
        }

        // --- Secret Passcode System ---
        function checkPasscode() {
            const inputVal = document.getElementById('passcode-input').value.trim().toUpperCase();
            const errorElement = document.getElementById('passcode-error');

            if (inputVal === 'I LOVE YOU DOWN') {
                errorElement.textContent = '';
                document.getElementById('hint-modal').style.display = 'flex';
            } else {
                errorElement.textContent = 'Incorrect passcode, my love. Try again!';
            }
        }

        function closeHintModal() {
            document.getElementById('hint-modal').style.display = 'none';
        }

        // Allow pressing Enter in the passcode field
        document.getElementById('passcode-input').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                checkPasscode();
            }
        });

        function acceptAdventure() {
            document.getElementById('adventure-stage-3').classList.add('hidden');
            const confirmStage = document.getElementById('adventure-stage-confirmation');
            confirmStage.classList.remove('hidden');

            // Burst of petals
            for (let i = 0; i < 80; i++) petals.push(new Petal());

            // Start adventure countdown
            startAdventureCountdown();

            document.getElementById('adventure-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // --- 3. Live Countdown to Saturday, 5 December 2026 (09:00 SAST / UTC+2) ---
        const adventureTargetDate = new Date('2026-12-05T09:00:00+02:00').getTime();
        let adventureTimerInterval = null;

        function updateAdventureCountdown() {
            const now = new Date().getTime();
            const difference = adventureTargetDate - now;

            if (difference <= 0) {
                document.getElementById('adv-days').textContent = '00';
                document.getElementById('adv-hours').textContent = '00';
                document.getElementById('adv-minutes').textContent = '00';
                document.getElementById('adv-seconds').textContent = '00';
                if (adventureTimerInterval) clearInterval(adventureTimerInterval);
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            document.getElementById('adv-days').textContent = String(days).padStart(2, '0');
            document.getElementById('adv-hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('adv-minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('adv-seconds').textContent = String(seconds).padStart(2, '0');
        }

        function startAdventureCountdown() {
            updateAdventureCountdown();
            if (!adventureTimerInterval) {
                adventureTimerInterval = setInterval(updateAdventureCountdown, 1000);
            }
        }

        // --- 4. Interactive Memory Match Game ---
        const emojis = ['🌹', '❤️', '✨', '💌'];
        let cardArray = [...emojis, ...emojis];
        let flippedCards = [];
        let matchedPairs = 0;
        let lockBoard = false;

        function initGame() {
            const gameBoard = document.getElementById('memory-game');
            gameBoard.innerHTML = '';
            matchedPairs = 0;
            document.getElementById('match-count').textContent = matchedPairs;
            flippedCards = [];
            lockBoard = false;

            cardArray.sort(() => 0.5 - Math.random());

            cardArray.forEach((symbol, index) => {
                const card = document.createElement('div');
                card.classList.add('h-20', 'bg-cream', 'border', 'border-stone-200', 'rounded-2xl', 'flex', 'items-center', 'justify-center', 'text-2xl', 'cursor-pointer', 'shadow-inner', 'transition-all', 'duration-300', 'hover:border-deep-rose');
                card.dataset.symbol = symbol;
                card.dataset.index = index;
                card.addEventListener('click', flipCard);
                gameBoard.appendChild(card);
            });
        }

        function flipCard() {
            if (lockBoard) return;
            if (this.classList.contains('matched') || this.classList.contains('flipped')) return;

            this.textContent = this.dataset.symbol;
            this.classList.add('bg-white', 'flipped', 'shadow-md');
            flippedCards.push(this);

            if (flippedCards.length === 2) {
                checkMatch();
            }
        }

        function checkMatch() {
            const [card1, card2] = flippedCards;
            const isMatch = card1.dataset.symbol === card2.dataset.symbol;

            if (isMatch) {
                card1.classList.add('matched', 'border-deep-rose');
                card2.classList.add('matched', 'border-deep-rose');
                matchedPairs++;
                document.getElementById('match-count').textContent = matchedPairs;
                flippedCards = [];

                if (matchedPairs === emojis.length) {
                    showModal("A Sweet Secret Unlocked", "You matched all our memories, Khanyisile! You make every single day of my life feel like poetry.");
                }
            } else {
                lockBoard = true;
                setTimeout(() => {
                    card1.textContent = '';
                    card2.textContent = '';
                    card1.classList.remove('bg-white', 'flipped', 'shadow-md');
                    card2.classList.remove('bg-white', 'flipped', 'shadow-md');
                    flippedCards = [];
                    lockBoard = false;
                }, 900);
            }
        }

        function showModal(title, message) {
            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-message').textContent = message;
            document.getElementById('modal').style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('modal').style.display = 'none';
        }

        // Initialize game on load
        initGame();

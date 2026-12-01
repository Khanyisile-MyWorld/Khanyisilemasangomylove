<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>For Khanyisile | An Adventure Invitation</title>
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Premium Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@200;300;400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    
    
</head>
<body class="bg-[#FAF7F2] text-[#3D2B29] selection:bg-[#E2B6B1] selection:text-[#3D2B29]">

    <!-- Floating Petal Canvas -->
    <canvas id="petal-canvas"></canvas>

    <!-- 1. Hero & Welcome Section -->
    <section class="min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-20">
        <p class="text-xs md:text-sm tracking-[0.3em] uppercase text-gold mb-4 animate-fade-in">A Dedicated Space For You</p>
        <h1 class="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-6 animate-fade-in-up">
            Welcome to our story, <br><span class="italic text-deep-rose">Khanyisile.</span>
        </h1>
        <div class="max-w-2xl mx-auto px-4 mt-4 animate-fade-in-up" style="animation-delay: 1s;">
            <p class="text-lg md:text-xl font-serif text-text-main/90 italic">
                "I created this quiet little corner of the world just for you. A place to pause, reflect, and hold close every beautiful heartbeat of what we share."
            </p>
        </div>
        <div class="scroll-indicator absolute bottom-10 text-[0.7rem] tracking-[3px] uppercase opacity-50">
            Scroll to explore
        </div>
    </section>

    <!-- 2. Deep Feelings / Narrative Note -->
    <section class="py-20 px-6 max-w-4xl mx-auto z-20 relative">
        <div class="bg-white/70 backdrop-blur-md p-8 md:p-14 rounded-3xl shadow-xl shadow-stone-200/50 border border-stone-100 text-center transition-all duration-700 hover:shadow-2xl">
            <span class="text-gold uppercase tracking-[0.2em] text-xs font-semibold block mb-3">From My Heart</span>
            <h2 class="text-3xl md:text-5xl font-serif mb-6">MY LOVE</h2>
            <div class="space-y-6 text-base md:text-lg text-text-main/80 font-light leading-relaxed max-w-2xl mx-auto">
                <p>
                   From the moment we met, you brought something beautiful into my life that I didn't even know was missing. I love the way your laughter brightens my day, how you listen and understand, and the happiness you bring into even the simplest moments. Every memory we've made together means so much to me. You're one of my first thoughts in the morning and someone who brings me peace at the end of the day. ❤️
                </p>
        
            </div>
        </div>
    </section>

    <!-- 3. Photo Gallery Section -->
    <section class="py-20 px-6 max-w-7xl mx-auto z-20 relative">
        <div class="text-center mb-16">
            <span class="text-gold uppercase tracking-[0.3em] text-xs block mb-2">Moments in Time</span>
            <h2 class="text-3xl md:text-5xl font-serif">Our Gallery of Memories</h2>
        </div>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="bg-white p-4 pb-12 shadow-md hover:shadow-2xl transition-all duration-500 rounded-lg transform hover:-translate-y-2 hover:rotate-1 group">
                <div class="overflow-hidden aspect-[4/5] bg-stone-100 mb-4 rounded">
                    <img src="herpictures/Khanyi 11.jpeg" alt="Memory 1" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='https://placehold.co/600x750/E2B6B1/3D2B29?text=Khanyisile+1'">
                </div>
                <p class="font-serif text-center text-sm tracking-widest text-deep-rose italic">Precious moments</p>
            </div>
            <div class="bg-white p-4 pb-12 shadow-md hover:shadow-2xl transition-all duration-500 rounded-lg transform sm:translate-y-6 hover:-translate-y-2 hover:-rotate-1 group">
                <div class="overflow-hidden aspect-[4/5] bg-stone-100 mb-4 rounded">
                    <img src="herpictures/Khanyi 2.jpeg" alt="Memory 2" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='https://placehold.co/600x750/E2B6B1/3D2B29?text=Khanyisile+2'">
                </div>
                <p class="font-serif text-center text-sm tracking-widest text-deep-rose italic">Radiant smile</p>
            </div>
            <div class="bg-white p-4 pb-12 shadow-md hover:shadow-2xl transition-all duration-500 rounded-lg transform hover:-translate-y-2 hover:rotate-1 group">
                <div class="overflow-hidden aspect-[4/5] bg-stone-100 mb-4 rounded">
                    <img src="herpictures/Khanyi 3.jpeg" alt="Memory 3" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='https://placehold.co/600x750/E2B6B1/3D2B29?text=Khanyisile+3'">
                </div>
                <p class="font-serif text-center text-sm tracking-widest text-deep-rose italic">Unforgettable days</p>
            </div>
            <div class="bg-white p-4 pb-12 shadow-md hover:shadow-2xl transition-all duration-500 rounded-lg transform sm:translate-y-6 hover:-translate-y-2 hover:-rotate-1 group">
                <div class="overflow-hidden aspect-[4/5] bg-stone-100 mb-4 rounded">
                    <img src="herpictures/Khanyi 4.jpeg" alt="Memory 4" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='https://placehold.co/600x750/E2B6B1/3D2B29?text=Khanyisile+4'">
                </div>
                <p class="font-serif text-center text-sm tracking-widest text-deep-rose italic">Pure elegance</p>
            </div>
            <div class="bg-white p-4 pb-12 shadow-md hover:shadow-2xl transition-all duration-500 rounded-lg transform hover:-translate-y-2 hover:rotate-1 group">
                <div class="overflow-hidden aspect-[4/5] bg-stone-100 mb-4 rounded">
                    <img src="herpictures/Khanyi 5.jpeg" alt="Memory 5" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='https://placehold.co/600x750/E2B6B1/3D2B29?text=Khanyisile+5'">
                </div>
                <p class="font-serif text-center text-sm tracking-widest text-deep-rose italic">Endless warmth</p>
            </div>
            <div class="bg-white p-4 pb-12 shadow-md hover:shadow-2xl transition-all duration-500 rounded-lg transform sm:translate-y-6 hover:-translate-y-2 hover:-rotate-1 group">
                <div class="overflow-hidden aspect-[4/5] bg-stone-100 mb-4 rounded">
                    <img src="herpictures/Khanyi 6.jpeg" alt="Memory 6" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="this.src='https://placehold.co/600x750/E2B6B1/3D2B29?text=Khanyisile+6'">
                </div>
                <p class="font-serif text-center text-sm tracking-widest text-deep-rose italic">My favorite person</p>
            </div>
        </div>
    </section>

    <!-- 4. Curated Apple Music Playlist Section -->
    <section class="py-20 px-6 max-w-4xl mx-auto z-20 relative">
        <div class="bg-gradient-to-br from-stone-900 to-stone-800 text-cream rounded-3xl p-8 md:p-14 shadow-2xl relative overflow-hidden text-center">
            <div class="absolute -right-20 -top-20 w-64 h-64 bg-deep-rose/30 rounded-full blur-3xl pointer-events-none"></div>
            
            <span class="text-gold uppercase tracking-[0.25em] text-xs font-medium block mb-3">A Curated Soundtrack</span>
            <h3 class="text-3xl md:text-4xl font-serif mb-4">Songs That Remind Me of You</h3>
            <p class="text-stone-300 text-sm md:text-base mb-8 max-w-xl mx-auto font-light">
                I put together a special playlist of melodies that capture every lovely thought I have of you. Listen directly on Apple Music anytime.
            </p>

            <a href="https://music.apple.com" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#fa243c] hover:bg-[#e01b33] text-white uppercase tracking-widest text-xs font-semibold shadow-xl transition-all duration-300 hover:-translate-y-1">
                <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.328 13.974c-.58.337-1.488.528-2.435.528-2.222 0-3.793-1.341-3.793-3.692 0-2.31 1.637-3.766 3.905-3.766.902 0 1.705.176 2.235.485v1.64c-.496-.282-1.205-.443-1.93-.443-1.24 0-2.072.783-2.072 2.052 0 1.258.85 2.023 2.115 2.023.702 0 1.348-.157 1.88-.445v1.618z"/>
                </svg>
                Listen on Apple Music
            </a>
        </div>
    </section>

    <!-- 5. THE ADVENTURE INVITATION -->
    <section id="adventure-section" class="py-24 px-6 max-w-4xl mx-auto z-20 relative">
        <div class="bg-white/85 backdrop-blur-md p-8 md:p-16 rounded-3xl shadow-xl border border-stone-200/80 transition-all duration-700 relative overflow-hidden">
            
            <!-- THE GRAND INVITATION REVEAL -->
            <div id="adventure-stage-3" class="text-center transition-all duration-700">
                <div class="inline-block border-y border-gold/40 py-3 px-8 mb-6">
                    <p class="text-xs tracking-[0.4em] uppercase text-gold font-semibold mb-1">05 · 12 · 2026</p>
                    <p class="text-sm font-serif tracking-widest text-stone-600">SATURDAY, 5 DECEMBER 2026</p>
                </div>

                <h2 class="text-4xl md:text-6xl font-serif text-deep-rose mb-6">An Adventure With You</h2>

                <div class="max-w-xl mx-auto space-y-4 text-text-main/80 font-light text-base md:text-lg leading-relaxed mb-8">
                    <p>
                        My love, the wait is over, I want to officially share what I have planned for our special day together!
                    </p>
                    <p>
                        I wanted to plan a day that blends fresh air, adventure, and cozy, intimate time for just the two of us.
                    </p>
                    <p class="font-serif italic text-xl text-gold pt-2">Here is our official plan for Saturday, 5 December 2026…</p>
                </div>

                <!-- OFFICIAL ITINERARY REVEAL CARDS -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10 text-left">
                    <!-- Activity 1 -->
                    <div class="bg-[#FAF7F2] p-6 rounded-2xl border border-soft-rose/80 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Part I · Morning</span>
                            <span class="text-2xl">🥾 🌿</span>
                        </div>
                        <h4 class="text-2xl font-serif text-deep-rose mb-2">Hiking at Taroko Trail</h4>
                        <p class="text-xs uppercase tracking-wider text-stone-500 mb-3">Modderfontein</p>
                        <p class="text-sm text-text-main/80 font-light leading-relaxed">
                            We'll start our adventure outdoors on the scenic trails of <strong>Taroko Trail in Modderfontein</strong>. Make sure to wear comfortable walking shoes and bring your energy for fresh air and nature!
                        </p>
                    </div>

                    <!-- Activity 2 -->
                    <div class="bg-[#FAF7F2] p-6 rounded-2xl border border-soft-rose/80 shadow-sm hover:shadow-md transition-shadow">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Part II · Afternoon</span>
                            <span class="text-2xl">🎨 🧺</span>
                        </div>
                        <h4 class="text-2xl font-serif text-deep-rose mb-2">Indoor Painting & Picnic</h4>
                        <p class="text-xs uppercase tracking-wider text-stone-500 mb-3">Cozy Movie & Art Date</p>
                        <p class="text-sm text-text-main/80 font-light leading-relaxed mb-3">
                            After our hike, we'll head indoors for an intimate picnic, watch our favourite movie, and paint together.
                        </p>
                        <p class="text-xs italic text-deep-rose bg-white/80 p-3 rounded-xl border border-soft-rose/50">
                            ✨ <strong>A little note for you:</strong> Since I know how much you love painting, you are more than welcome to bring along some of your own paint stuff!
                        </p>
                    </div>
                </div>

                <!-- SECRET PASSCODE & HINT UNLOCK SECTION -->
                <div class="my-8 p-6 bg-[#FAF7F2] border border-soft-rose rounded-2xl max-w-md mx-auto shadow-inner text-center">
                    <p class="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-1">🔐 Secret Love Note & Checklist</p>
                    <p class="text-sm text-stone-600 mb-4 font-light">Enter our secret phrase (<span class="italic">I LOVE YOU DOWN</span>) to unlock your official prep note:</p>
                    <input type="text" id="passcode-input" placeholder="ENTER SECRET CODE" class="w-full px-4 py-3 rounded-full border border-gold text-center text-xs tracking-widest uppercase outline-none focus:border-deep-rose transition-colors bg-white mb-3">
                    <button onclick="checkPasscode()" class="px-6 py-2.5 rounded-full bg-deep-rose text-white uppercase tracking-widest text-xs font-medium hover:bg-rose-700 transition-all shadow-md">
                        Unlock Prep Note
                    </button>
                    <p id="passcode-error" class="text-xs text-deep-rose mt-2 min-h-[1.25rem] font-medium"></p>
                </div>

                <h3 class="text-3xl md:text-5xl font-serif text-text-main font-normal tracking-wide mb-10 leading-snug">
                    BABY THE WAIT IS OVER
                </h3>

                <!-- RESPONSE OPTIONS -->
                <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <button onclick="acceptAdventure()" class="w-full sm:w-auto px-8 py-4 rounded-full bg-deep-rose text-white uppercase tracking-widest text-xs font-medium shadow-xl hover:bg-rose-700 hover:-translate-y-1 transition-all">
                        YES, MY LOVE ❤️
                    </button>
                    <button onclick="openMoreDetailsModal()" class="w-full sm:w-auto px-8 py-4 rounded-full bg-soft-rose/80 hover:bg-soft-rose text-text-main uppercase tracking-widest text-xs font-medium shadow-md transition-all">
                        Tell Me a Little More…
                    </button>
                </div>
            </div>

            <!-- STAGE 4 CONFIRMATION & COUNTDOWN -->
            <div id="adventure-stage-confirmation" class="hidden text-center transition-all duration-700">
                <div class="text-center">
                    <span class="text-4xl mb-2 block">✨ ❤️ ✨</span>
                    <h3 class="text-3xl md:text-5xl font-serif text-deep-rose mb-4">YOU'VE MADE ME SO HAPPY. ❤️</h3>
                    <p class="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-6">It's a date, my love!</p>
                    
                    <div class="max-w-xl mx-auto space-y-4 text-text-main/80 font-light text-base md:text-lg mb-8">
                        <p>
                            Saturday, 5 December 2026 is officially our adventure day!
                        </p>
                        <div class="bg-[#FAF7F2] p-5 rounded-2xl border border-soft-rose/70 text-sm md:text-base space-y-2 text-left sm:text-center">
                            <p>🥾 <strong>Morning:</strong> Hiking at <strong>Taroko Trail, Modderfontein</strong></p>
                            <p>🎨 <strong>Afternoon:</strong> Intimate <strong>Indoor Painting, Picnic & Our Favourite Movie</strong></p>
                            <p class="text-xs italic text-deep-rose pt-1">Don't forget—you're more than welcome to bring your favorite painting supplies!</p>
                        </div>
                        <p class="italic font-serif text-xl text-deep-rose pt-2">
                            I cannot wait to make these memories with you.
                        </p>
                        <p class="text-sm font-medium tracking-wider text-stone-500 uppercase">
                            Love always, your favourite person.
                        </p>
                    </div>

                    <!-- Live Countdown to Saturday, 5 December 2026 (09:00 SAST) -->
                    <div class="pt-8 border-t border-stone-200">
                        <span class="text-xs uppercase tracking-[0.3em] text-gold font-semibold block mb-4">Countdown to Our Adventure</span>
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto">
                            <div class="bg-cream p-4 rounded-2xl border border-stone-200 shadow-inner">
                                <span id="adv-days" class="text-3xl md:text-4xl font-serif text-deep-rose font-bold block">00</span>
                                <span class="text-xs uppercase tracking-wider text-stone-500">Days</span>
                            </div>
                            <div class="bg-cream p-4 rounded-2xl border border-stone-200 shadow-inner">
                                <span id="adv-hours" class="text-3xl md:text-4xl font-serif text-deep-rose font-bold block">00</span>
                                <span class="text-xs uppercase tracking-wider text-stone-500">Hours</span>
                            </div>
                            <div class="bg-cream p-4 rounded-2xl border border-stone-200 shadow-inner">
                                <span id="adv-minutes" class="text-3xl md:text-4xl font-serif text-deep-rose font-bold block">00</span>
                                <span class="text-xs uppercase tracking-wider text-stone-500">Minutes</span>
                            </div>
                            <div class="bg-cream p-4 rounded-2xl border border-stone-200 shadow-inner">
                                <span id="adv-seconds" class="text-3xl md:text-4xl font-serif text-deep-rose font-bold block">00</span>
                                <span class="text-xs uppercase tracking-wider text-stone-500">Seconds</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>

    <!-- 6. Interactive Memory Game Section -->
    <section class="py-20 px-6 max-w-4xl mx-auto z-20 relative">
        <div class="bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-xl border border-stone-200 text-center">
            <span class="text-gold uppercase tracking-[0.3em] text-xs font-semibold block mb-3">Play Together</span>
            <h2 class="text-3xl md:text-4xl font-serif mb-3">Our Love Memory Match</h2>
            <p class="text-stone-600 text-sm md:text-base mb-8 max-w-md mx-auto font-light">
                Test your memory! Match the romantic icons to unlock a special secret note just for you.
            </p>

            <div id="memory-game" class="grid grid-cols-4 gap-3 sm:gap-4 max-w-md mx-auto mb-6">
                <!-- Cards generated via JS -->
            </div>

            <div class="flex justify-between items-center max-w-md mx-auto px-2">
                <p id="game-status" class="text-sm font-medium text-deep-rose">Matches: <span id="match-count">0</span> / 4</p>
                <button onclick="initGame()" class="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs uppercase tracking-wider transition-colors font-medium">
                    Reset Game
                </button>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="py-12 text-center text-xs tracking-widest text-stone-500 uppercase z-20 relative border-t border-stone-200/60">
        <p>Made with infinite love for Khanyisile By MPUMELELO HLONGWANE</p>
    </footer>

    <!-- Modal for 'Tell Me a Little More...' Response -->
    <div id="details-modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 hidden flex justify-center items-center p-4">
        <div class="bg-white p-8 md:p-10 rounded-3xl shadow-2xl max-w-md w-full text-center border border-stone-100 animate-fade-in-up">
            <span class="text-3xl mb-2 block">✨ ❤️</span>
            <h4 class="text-2xl font-serif mb-4 text-deep-rose">A Little Extra Note for You ❤️</h4>
            <div class="text-stone-600 text-sm md:text-base space-y-3 mb-6 font-light leading-relaxed">

                <p>All you need are comfortable shoes for <strong>Taroko Trail</strong> and any of your own <strong>painting supplies</strong> you'd love to bring along for our indoor painting session!</p>
                <p class="font-medium text-text-main pt-2">So, what do you say? Are you ready for December 5th?</p>
            </div>
            <button onclick="closeDetailsModal()" class="w-full py-3.5 bg-deep-rose text-white rounded-full uppercase tracking-wider text-xs font-medium shadow-md hover:bg-rose-700 transition-colors">
                Back to the Question ❤️
            </button>
        </div>
    </div>

    <!-- Modal for Secret Passcode Hint Reveal -->
    <div id="hint-modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 hidden flex justify-center items-center p-4">
        <div class="bg-white p-8 md:p-10 rounded-3xl shadow-2xl max-w-md w-full text-center border border-stone-100 animate-fade-in-up">
            <span class="text-4xl mb-2 block">🥾 🎨</span>
            <h4 class="text-3xl font-serif mb-4 text-deep-rose">Your Adventure Checklist!</h4>
            <div class="text-stone-600 text-sm md:text-base space-y-4 mb-6 font-light leading-relaxed text-left">
                <p><strong>1. Taroko Trail (Modderfontein):</strong> Wear comfortable sneakers/hiking shoes and clothes you can move freely in for our morning trail walk.</p>
                <p><strong>2. Indoor Painting & Picnic:</strong> We'll relax indoors with a cozy picnic and our favourite movie while we paint. Since you enjoy painting so much, feel free to bring any of your favorite brushes, paints, or supplies!</p>
                <p class="font-medium text-text-main text-center pt-1">Can't wait to spend the whole day with you, Khanyisile! ❤️</p>
            </div>
            <button onclick="closeHintModal()" class="w-full py-3.5 bg-deep-rose text-white rounded-full uppercase tracking-wider text-xs font-medium shadow-md hover:bg-rose-700 transition-colors">
                Got It, My Love!
            </button>
        </div>
    </div>

    <!-- Custom Message Modal for Game -->
    <div id="modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 hidden flex justify-center items-center p-4">
        <div class="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center border border-stone-100 animate-fade-in-up">
            <h4 id="modal-title" class="text-2xl font-serif mb-2 text-deep-rose">A Note For You</h4>
            <p id="modal-message" class="text-stone-600 text-sm mb-6 leading-relaxed">You successfully matched all the memories!</p>
            <button onclick="closeModal()" class="w-full py-3 bg-deep-rose text-white rounded-full uppercase tracking-wider text-xs font-medium shadow-md hover:bg-rose-700 transition-colors">
                Wonderful
            </button>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>

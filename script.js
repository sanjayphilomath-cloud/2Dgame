(function () {
    'use strict';

    // =========================================================================
    // 1. CHEMISTRY ELEMENT DATABASE & LEVEL ACHIEVEMENT BADGES
    // =========================================================================
    const LEVEL_BADGES = {
        1: {
            id: 'L1_INITIATES',
            title: 'VALENCE INITIATE',
            subtitle: 'Mastered Core Atomic Bonds • Level 01',
            tier: 'BRONZE-CYAN TIER',
            primary: '#38bdf8',
            secondary: '#10b981',
            bgTop: '#082f49',
            bgBottom: '#064e3b',
            emblemType: 'atom'
        },
        2: {
            id: 'L2_NAVIGATORS',
            title: 'ION NAVIGATOR',
            subtitle: 'Evaded Contaminant Surge • Level 02',
            tier: 'SOLAR-AMBER TIER',
            primary: '#fbbf24',
            secondary: '#f97316',
            bgTop: '#451a03',
            bgBottom: '#7c2d12',
            emblemType: 'shield'
        },
        3: {
            id: 'L3_ALCHEMIST',
            title: 'QUANTUM ALCHEMIST',
            subtitle: 'Conquered Fusion Overdrive • Level 03',
            tier: 'MYTHIC PLASMA TIER',
            primary: '#e879f9',
            secondary: '#22d3ee',
            bgTop: '#3b0764',
            bgBottom: '#164e63',
            emblemType: 'prism'
        }
    };

    const ELEMENT_POOLS = {
        level1: [
            {
                id: 'H',
                atomicNumber: 1,
                atomicMass: '1.008 u',
                shells: [1],
                symbol: 'H',
                name: 'Hydrogen',
                category: 'Reactive Nonmetal',
                accent: '#38bdf8',
                propertyTitle: 'Lightest Gas',
                propertySub: 'Atomic #1 • Stars & Fuel',
                fact: 'Hydrogen (H, #1) has 1 proton and 1 valence electron, fueling stars via nuclear fusion.'
            },
            {
                id: 'O',
                atomicNumber: 8,
                atomicMass: '15.999 u',
                shells: [2, 6],
                symbol: 'O',
                name: 'Oxygen',
                category: 'Reactive Nonmetal',
                accent: '#34d399',
                propertyTitle: 'Supports Combustion',
                propertySub: 'Atomic #8 • 21% of Air',
                fact: 'Oxygen (O, #8) has 6 valence electrons and readily forms covalent bonds like H₂O.'
            },
            {
                id: 'C',
                atomicNumber: 6,
                atomicMass: '12.011 u',
                shells: [2, 4],
                symbol: 'C',
                name: 'Carbon',
                category: 'Polyatomic Nonmetal',
                accent: '#a78bfa',
                propertyTitle: 'Organic Backbone',
                propertySub: 'Atomic #6 • Forms 4 Bonds',
                fact: 'Carbon (C, #6) has 4 valence electrons, enabling complex chains for all organic life.'
            },
            {
                id: 'Au',
                atomicNumber: 79,
                atomicMass: '196.97 u',
                shells: [2, 8, 18, 1],
                symbol: 'Au',
                name: 'Gold',
                category: 'Transition Metal',
                accent: '#fbbf24',
                propertyTitle: 'Tarnish-Free Noble Metal',
                propertySub: 'Atomic #79 • High Conductivity',
                fact: 'Gold (Au, #79) resists oxidation and is prized in aerospace and microcircuitry.'
            }
        ],
        level2: [
            {
                id: 'Na',
                atomicNumber: 11,
                atomicMass: '22.990 u',
                shells: [2, 8, 1],
                symbol: 'Na',
                name: 'Sodium',
                category: 'Alkali Metal',
                accent: '#fb7185',
                propertyTitle: 'Reacts Violently in Water',
                propertySub: 'Atomic #11 • Soft Alkali Metal',
                fact: 'Sodium (Na, #11) eagerly donates its lone outer-shell electron in exothermic reactions.'
            },
            {
                id: 'Ne',
                atomicNumber: 10,
                atomicMass: '20.180 u',
                shells: [2, 8],
                symbol: 'Ne',
                name: 'Neon',
                category: 'Noble Gas',
                accent: '#f472b6',
                propertyTitle: 'Inert Glow-Discharge Gas',
                propertySub: 'Atomic #10 • Full Valence Shell',
                fact: 'Neon (Ne, #10) has a full 8-electron outer octet, making it chemically unreactive.'
            },
            {
                id: 'Fe',
                atomicNumber: 26,
                atomicMass: '55.845 u',
                shells: [2, 8, 14, 2],
                symbol: 'Fe',
                name: 'Iron',
                category: 'Transition Metal',
                accent: '#fb923c',
                propertyTitle: 'Ferromagnetic Core Metal',
                propertySub: 'Atomic #26 • Steel & Hemoglobin',
                fact: 'Iron (Fe, #26) forms Earth’s magnetic core and binds oxygen in blood hemoglobin.'
            },
            {
                id: 'Cl',
                atomicNumber: 17,
                atomicMass: '35.45 u',
                shells: [2, 8, 7],
                symbol: 'Cl',
                name: 'Chlorine',
                category: 'Halogen',
                accent: '#a3e635',
                propertyTitle: 'Yellow-Green Disinfectant',
                propertySub: 'Atomic #17 • Reactive Halogen',
                fact: 'Chlorine (Cl, #17) needs just 1 electron to complete its outer shell, forming NaCl with Sodium.'
            },
            {
                id: 'He',
                atomicNumber: 2,
                atomicMass: '4.0026 u',
                shells: [2],
                symbol: 'He',
                name: 'Helium',
                category: 'Noble Gas',
                accent: '#22d3ee',
                propertyTitle: 'Lowest Boiling Point',
                propertySub: 'Atomic #2 • Lighter Than Air',
                fact: 'Helium (He, #2) has a complete 2-electron first shell and never freezes at normal pressure.'
            }
        ],
        level3: [
            {
                id: 'U',
                atomicNumber: 92,
                atomicMass: '238.03 u',
                shells: [2, 8, 18, 32, 21, 9, 2],
                symbol: 'U',
                name: 'Uranium',
                category: 'Actinide Metal',
                accent: '#e879f9',
                propertyTitle: 'Nuclear Fission Fuel',
                propertySub: 'Atomic #92 • Heavy Actinide',
                fact: 'Uranium (U, #92) is the heaviest naturally occurring primordial element used in nuclear reactors.'
            },
            {
                id: 'Cu',
                atomicNumber: 29,
                atomicMass: '63.546 u',
                shells: [2, 8, 18, 1],
                symbol: 'Cu',
                name: 'Copper',
                category: 'Transition Metal',
                accent: '#fb923c',
                propertyTitle: 'Ductile Electrical Wiring',
                propertySub: 'Atomic #29 • Reddish Metal',
                fact: 'Copper (Cu, #29) has exceptional thermal and electrical conductivity for power grids.'
            },
            {
                id: 'Si',
                atomicNumber: 14,
                atomicMass: '28.085 u',
                shells: [2, 8, 4],
                symbol: 'Si',
                name: 'Silicon',
                category: 'Metalloid',
                accent: '#38bdf8',
                propertyTitle: 'Microchip Semiconductor',
                propertySub: 'Atomic #14 • 4 Valence e⁻',
                fact: 'Silicon (Si, #14) forms crystalline wafers that power modern transistors and solar cells.'
            },
            {
                id: 'K',
                atomicNumber: 19,
                atomicMass: '39.098 u',
                shells: [2, 8, 8, 1],
                symbol: 'K',
                name: 'Potassium',
                category: 'Alkali Metal',
                accent: '#fb7185',
                propertyTitle: 'Lilac Flame Electrolyte',
                propertySub: 'Atomic #19 • Essential Ion',
                fact: 'Potassium (K, #19) burns with a violet flame and regulates nerve signals in living cells.'
            },
            {
                id: 'Ag',
                atomicNumber: 47,
                atomicMass: '107.87 u',
                shells: [2, 8, 18, 18, 1],
                symbol: 'Ag',
                name: 'Silver',
                category: 'Transition Metal',
                accent: '#cbd5e1',
                propertyTitle: 'Highest Reflectivity Metal',
                propertySub: 'Atomic #47 • Top Conductor',
                fact: 'Silver (Ag, #47) possesses the highest electrical and thermal conductivity of all metals.'
            },
            {
                id: 'Ar',
                atomicNumber: 18,
                atomicMass: '39.948 u',
                shells: [2, 8, 8],
                symbol: 'Ar',
                name: 'Argon',
                category: 'Noble Gas',
                accent: '#34d399',
                propertyTitle: 'Inert Welding Shield Gas',
                propertySub: 'Atomic #18 • 0.93% of Air',
                fact: 'Argon (Ar, #18) prevents oxidation during high-temperature arc welding and lighting.'
            }
        ]
    };

    // =========================================================================
    // 2. WEB AUDIO SYNTHESIZER
    // =========================================================================
    class SoundEngine {
        constructor() {
            this.ctx = null;
            this.muted = false;
        }

        ensureContext() {
            if (!this.ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) this.ctx = new AudioCtx();
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume().catch(() => { });
            }
        }

        toggleMute() {
            this.muted = !this.muted;
            return this.muted;
        }

        playTone(freq, type = 'sine', duration = 0.14, gainVal = 0.12, slideTo = null) {
            if (this.muted) return;
            this.ensureContext();
            if (!this.ctx) return;

            try {
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, now);
                if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);

                gain.gain.setValueAtTime(gainVal, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + duration);
            } catch (e) { }
        }

        playLogin() {
            this.playTone(440, 'triangle', 0.12, 0.12);
            setTimeout(() => this.playTone(554.37, 'triangle', 0.14, 0.12), 75);
            setTimeout(() => this.playTone(659.25, 'sine', 0.22, 0.14), 150);
        }

        playPickup() {
            this.playTone(460, 'triangle', 0.1, 0.1, 680);
        }

        playPartialMatch() {
            this.playTone(554.37, 'sine', 0.14, 0.13, 698.46);
        }

        playFullMatch() {
            this.playTone(523.25, 'triangle', 0.15, 0.14);
            setTimeout(() => this.playTone(659.25, 'triangle', 0.15, 0.14), 65);
            setTimeout(() => this.playTone(783.99, 'sine', 0.25, 0.16), 130);
            setTimeout(() => this.playTone(1046.5, 'sine', 0.28, 0.12), 195);
        }

        playScratchSparkle() {
            this.playTone(880 + Math.random() * 520, 'sine', 0.06, 0.05, 1400);
        }

        playBadgeUnlock() {
            const notes = [587.33, 739.99, 880, 1174.66];
            notes.forEach((n, idx) => {
                setTimeout(() => this.playTone(n, 'triangle', 0.22, 0.14), idx * 75);
            });
        }

        playError() {
            this.playTone(185, 'sawtooth', 0.22, 0.12, 110);
        }

        playZap() {
            this.playTone(340, 'square', 0.18, 0.13, 90);
            setTimeout(() => this.playTone(145, 'sawtooth', 0.16, 0.11, 70), 55);
        }

        playVictory() {
            const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
            notes.forEach((n, idx) => {
                setTimeout(() => this.playTone(n, 'triangle', 0.24, 0.13), idx * 85);
            });
        }
    }

    // =========================================================================
    // 3. GAME STATE & DOM REFERENCES
    // =========================================================================
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const wrapper = document.getElementById('canvas-wrapper');
    const sound = new SoundEngine();

    // Interactive Login Background Canvas
    const loginBgCanvas = document.getElementById('login-bg-canvas');
    const loginBgCtx = loginBgCanvas ? loginBgCanvas.getContext('2d') : null;
    const loginPointer = { x: -999, y: -999 };
    let loginAtoms = [];

    const loginScreen = document.getElementById('login-screen');
    const loginForm = document.getElementById('login-form');
    const inputChemistName = document.getElementById('input-chemist-name');
    const loginError = document.getElementById('login-error');
    const avatarButtons = document.querySelectorAll('.avatar-chip');
    const btnGuestLogin = document.getElementById('btn-guest-login');
    const btnLogout = document.getElementById('btn-logout');
    const welcomeUserPill = document.getElementById('welcome-user-pill');

    const hudUserBadge = document.getElementById('hud-user-badge');
    const hudBestScore = document.getElementById('hud-best-score');
    const hudBadgesCount = document.getElementById('hud-badges-count');
    const hudLevelBadge = document.getElementById('hud-level-badge');
    const hudMatches = document.getElementById('hud-matches');
    const hudCombo = document.getElementById('hud-combo');
    const hudScore = document.getElementById('hud-score');
    const hudTimer = document.getElementById('hud-timer');
    const hudTimerBox = document.getElementById('hud-timer-box');
    const btnAudio = document.getElementById('btn-audio');
    const iconSoundOn = document.getElementById('icon-sound-on');
    const iconSoundOff = document.getElementById('icon-sound-off');
    const btnRestart = document.getElementById('btn-restart');
    const btnCodex = document.getElementById('btn-codex');
    const btnCloseCodex = document.getElementById('btn-close-codex');
    const codexDrawer = document.getElementById('codex-drawer');
    const codexList = document.getElementById('codex-list');
    const btnTrophy = document.getElementById('btn-trophy');
    const btnCloseTrophy = document.getElementById('btn-close-trophy');
    const trophyDrawer = document.getElementById('trophy-drawer');
    const trophyList = document.getElementById('trophy-list');

    const modalStart = document.getElementById('modal-start');
    const modalOutcome = document.getElementById('modal-outcome');
    const outcomeBadge = document.getElementById('outcome-badge');
    const outcomeTitle = document.getElementById('outcome-title');
    const outcomeDesc = document.getElementById('outcome-desc');
    const outcomeScore = document.getElementById('outcome-score');
    const outcomeAccuracy = document.getElementById('outcome-accuracy');
    const outcomeRank = document.getElementById('outcome-rank');
    const outcomeActions = document.getElementById('outcome-actions');

    const scratchCardSection = document.getElementById('scratch-card-section');
    const scratchProgressLabel = document.getElementById('scratch-progress-label');
    const badgeRevealCanvas = document.getElementById('badge-reveal-canvas');
    const scratchFoilCanvas = document.getElementById('scratch-foil-canvas');

    const LEVEL_DURATIONS = { 1: 0, 2: 45.0, 3: 50.0 };

    const state = {
        user: {
            name: 'Guest Chemist',
            code: 'QTM',
            division: 'Quantum',
            bestScore: 0,
            unlockedBadges: []
        },
        phase: 'LOGIN',
        level: 1,
        score: 0,
        combo: 0,
        attempts: 0,
        correctLinks: 0,
        timer: 0,
        elapsed: 0,
        width: 1280,
        height: 720,
        dpr: 1,

        elementNodes: [],
        symbolNodes: [],
        propertyNodes: [],
        blockers: [],
        particles: [],
        shockwaves: [],
        floatingTexts: [],
        ambientMolecules: [],

        draggingFrom: null,
        hoveredElement: null,
        inspectedElement: null,
        pointer: { x: 0, y: 0, active: false },
        stunTimer: 0,
        shakeTimer: 0,
        statusBanner: 'Select or drag an Element node to inspect its Bohr Atom & bond its Symbol + Property!'
    };

    // =========================================================================
    // 4. INTERACTIVE LOGIN MOLECULAR LATTICE ANIMATION
    // =========================================================================
    function initLoginLattice() {
        if (!loginBgCanvas) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        loginBgCanvas.width = w;
        loginBgCanvas.height = h;
        const symbols = ['H', 'O', 'C', 'Au', 'Na', 'Ne', 'Fe', 'Cl', 'He', 'U', 'Cu', 'Si'];
        const colors = ['#38bdf8', '#34d399', '#fbbf24', '#e879f9', '#fb7185'];
        loginAtoms = Array.from({ length: 22 }, (_, i) => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 28,
            vy: (Math.random() - 0.5) * 28,
            r: 14 + (i % 3) * 3,
            sym: symbols[i % symbols.length],
            color: colors[i % colors.length]
        }));
    }

    function updateAndRenderLoginLattice(dt) {
        if (state.phase !== 'LOGIN' || !loginBgCtx || !loginBgCanvas) return;
        const w = loginBgCanvas.width;
        const h = loginBgCanvas.height;
        loginBgCtx.clearRect(0, 0, w, h);

        for (const a of loginAtoms) {
            a.x += a.vx * dt;
            a.y += a.vy * dt;
            if (a.x < 20 || a.x > w - 20) a.vx *= -1;
            if (a.y < 20 || a.y > h - 20) a.vy *= -1;
        }

        // Draw covalent plasma links between nearby nodes and pointer
        for (let i = 0; i < loginAtoms.length; i++) {
            const a = loginAtoms[i];
            for (let j = i + 1; j < loginAtoms.length; j++) {
                const b = loginAtoms[j];
                const dist = Math.hypot(a.x - b.x, a.y - b.y);
                if (dist < 145) {
                    loginBgCtx.beginPath();
                    loginBgCtx.moveTo(a.x, a.y);
                    loginBgCtx.lineTo(b.x, b.y);
                    loginBgCtx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 145) * 0.22})`;
                    loginBgCtx.lineWidth = 1.2;
                    loginBgCtx.stroke();
                }
            }

            const pDist = Math.hypot(a.x - loginPointer.x, a.y - loginPointer.y);
            if (pDist < 180) {
                loginBgCtx.beginPath();
                loginBgCtx.moveTo(a.x, a.y);
                loginBgCtx.lineTo(loginPointer.x, loginPointer.y);
                loginBgCtx.strokeStyle = `rgba(16, 185, 129, ${(1 - pDist / 180) * 0.55})`;
                loginBgCtx.lineWidth = 1.8;
                loginBgCtx.stroke();
            }

            loginBgCtx.beginPath();
            loginBgCtx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            loginBgCtx.fillStyle = 'rgba(15, 23, 42, 0.75)';
            loginBgCtx.fill();
            loginBgCtx.lineWidth = 1.2;
            loginBgCtx.strokeStyle = a.color + '66';
            loginBgCtx.stroke();

            loginBgCtx.font = '700 10px "JetBrains Mono", monospace';
            loginBgCtx.fillStyle = a.color + 'aa';
            loginBgCtx.textAlign = 'center';
            loginBgCtx.textBaseline = 'middle';
            loginBgCtx.fillText(a.sym, a.x, a.y);
        }
    }

    loginScreen.addEventListener('mousemove', (e) => {
        loginPointer.x = e.clientX;
        loginPointer.y = e.clientY;
    });

    // =========================================================================
    // 5. INTERACTIVE SCRATCH-CARD ACHIEVEMENT BADGE ENGINE
    // =========================================================================
    let isScratching = false;
    let scratchRevealed = false;
    let lastScratchSound = 0;

    function drawBadgeEmblem(bCtx, cx, cy, type, primary, secondary) {
        bCtx.save();
        bCtx.translate(cx, cy);

        bCtx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const px = Math.cos(a) * 32;
            const py = Math.sin(a) * 32;
            if (i === 0) bCtx.moveTo(px, py);
            else bCtx.lineTo(px, py);
        }
        bCtx.closePath();
        bCtx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        bCtx.fill();
        bCtx.lineWidth = 2.5;
        bCtx.strokeStyle = primary;
        bCtx.stroke();

        bCtx.strokeStyle = secondary;
        bCtx.lineWidth = 2;

        if (type === 'atom') {
            for (let r = 0; r < 3; r++) {
                bCtx.save();
                bCtx.rotate((Math.PI / 3) * r);
                bCtx.beginPath();
                bCtx.ellipse(0, 0, 20, 7.5, 0, 0, Math.PI * 2);
                bCtx.stroke();
                bCtx.restore();
            }
            bCtx.beginPath();
            bCtx.arc(0, 0, 4.5, 0, Math.PI * 2);
            bCtx.fillStyle = primary;
            bCtx.fill();
        } else if (type === 'shield') {
            bCtx.beginPath();
            bCtx.moveTo(0, -19);
            bCtx.lineTo(16, -11);
            bCtx.lineTo(14, 6);
            bCtx.quadraticCurveTo(0, 20, 0, 20);
            bCtx.quadraticCurveTo(0, 20, -14, 6);
            bCtx.lineTo(-16, -11);
            bCtx.closePath();
            bCtx.stroke();
            bCtx.beginPath();
            bCtx.moveTo(-4, 1);
            bCtx.lineTo(2, -8);
            bCtx.lineTo(0, -1);
            bCtx.lineTo(5, -1);
            bCtx.lineTo(-1, 9);
            bCtx.lineTo(1, 1);
            bCtx.closePath();
            bCtx.fillStyle = primary;
            bCtx.fill();
        } else {
            bCtx.beginPath();
            bCtx.moveTo(0, -20);
            bCtx.lineTo(18, 12);
            bCtx.lineTo(-18, 12);
            bCtx.closePath();
            bCtx.stroke();
            bCtx.beginPath();
            bCtx.arc(0, 2, 6, 0, Math.PI * 2);
            bCtx.fillStyle = primary;
            bCtx.fill();
        }

        bCtx.restore();
    }

    function setupScratchCardForLevel(levelNum) {
        const badge = LEVEL_BADGES[levelNum];
        if (!badge) return;

        scratchRevealed = false;
        isScratching = false;
        scratchProgressLabel.textContent = '0% Scratched';
        scratchFoilCanvas.style.opacity = '1';
        scratchFoilCanvas.style.transition = 'none';

        const w = 380;
        const h = 144;
        badgeRevealCanvas.width = w;
        badgeRevealCanvas.height = h;
        scratchFoilCanvas.width = w;
        scratchFoilCanvas.height = h;

        const bCtx = badgeRevealCanvas.getContext('2d');
        const bgGrad = bCtx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, badge.bgTop);
        bgGrad.addColorStop(1, badge.bgBottom);
        bCtx.fillStyle = bgGrad;
        bCtx.fillRect(0, 0, w, h);

        bCtx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
        bCtx.lineWidth = 1;
        for (let x = -h; x < w + h; x += 18) {
            bCtx.beginPath();
            bCtx.moveTo(x, 0);
            bCtx.lineTo(x + h, h);
            bCtx.stroke();
        }

        drawBadgeEmblem(bCtx, 58, h / 2, badge.emblemType, badge.primary, badge.secondary);

        bCtx.textAlign = 'left';
        bCtx.font = '700 10px "JetBrains Mono", monospace';
        bCtx.fillStyle = badge.primary;
        bCtx.fillText(badge.tier, 106, 42);

        bCtx.font = '800 18px "Inter", sans-serif';
        bCtx.fillStyle = '#ffffff';
        bCtx.fillText(badge.title, 106, 68);

        bCtx.font = '500 11px "Inter", sans-serif';
        bCtx.fillStyle = '#cbd5e1';
        bCtx.fillText(badge.subtitle, 106, 90);

        bCtx.font = '700 10px "JetBrains Mono", monospace';
        bCtx.fillStyle = '#fde68a';
        bCtx.fillText(`AWARDED TO: ${state.user.name.toUpperCase()}`, 106, 114);

        const fCtx = scratchFoilCanvas.getContext('2d');
        fCtx.globalCompositeOperation = 'source-over';
        const foilGrad = fCtx.createLinearGradient(0, 0, w, h);
        foilGrad.addColorStop(0, '#475569');
        foilGrad.addColorStop(0.35, '#94a3b8');
        foilGrad.addColorStop(0.65, '#64748b');
        foilGrad.addColorStop(1, '#334155');
        fCtx.fillStyle = foilGrad;
        fCtx.fillRect(0, 0, w, h);

        fCtx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
        fCtx.lineWidth = 1;
        for (let i = 0; i < w; i += 10) {
            fCtx.beginPath();
            fCtx.moveTo(i, 0);
            fCtx.lineTo(i, h);
            fCtx.stroke();
        }

        fCtx.fillStyle = '#0f172a';
        fCtx.font = '800 13px "JetBrains Mono", monospace';
        fCtx.textAlign = 'center';
        fCtx.fillText('✦ SCRATCH HERE TO UNLOCK BADGE ✦', w / 2, h / 2 - 4);
        fCtx.font = '600 10px "Inter", sans-serif';
        fCtx.fillText('Rub across foil with mouse or finger', w / 2, h / 2 + 15);
    }

    function scratchAt(clientX, clientY) {
        if (scratchRevealed) return;
        const rect = scratchFoilCanvas.getBoundingClientRect();
        const scaleX = scratchFoilCanvas.width / rect.width;
        const scaleY = scratchFoilCanvas.height / rect.height;
        const x = (clientX - rect.left) * scaleX;
        const y = (clientY - rect.top) * scaleY;

        const fCtx = scratchFoilCanvas.getContext('2d');
        fCtx.globalCompositeOperation = 'destination-out';
        fCtx.beginPath();
        fCtx.arc(x, y, 22, 0, Math.PI * 2);
        fCtx.fill();

        const now = performance.now();
        if (now - lastScratchSound > 85) {
            sound.playScratchSparkle();
            lastScratchSound = now;
        }

        checkScratchCompletion();
    }

    function checkScratchCompletion() {
        if (scratchRevealed) return;
        const fCtx = scratchFoilCanvas.getContext('2d');
        const imgData = fCtx.getImageData(0, 0, scratchFoilCanvas.width, scratchFoilCanvas.height).data;
        let cleared = 0;
        const totalPixels = imgData.length / 16;
        for (let i = 3; i < imgData.length; i += 16) {
            if (imgData[i] < 128) cleared++;
        }
        const pct = Math.min(100, Math.round((cleared / totalPixels) * 100));
        scratchProgressLabel.textContent = `${pct}% Scratched`;

        if (pct >= 45) {
            scratchRevealed = true;
            scratchProgressLabel.textContent = '100% UNLOCKED!';
            scratchFoilCanvas.style.transition = 'opacity 0.45s ease';
            scratchFoilCanvas.style.opacity = '0';
            sound.playBadgeUnlock();
            unlockBadgeForUser(state.level);
        }
    }

    scratchFoilCanvas.addEventListener('mousedown', (e) => {
        isScratching = true;
        scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', (e) => {
        if (isScratching) scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener('mouseup', () => {
        isScratching = false;
    });

    scratchFoilCanvas.addEventListener(
        'touchstart',
        (e) => {
            if (e.touches.length > 0) {
                e.preventDefault();
                isScratching = true;
                scratchAt(e.touches[0].clientX, e.touches[0].clientY);
            }
        },
        { passive: false }
    );
    scratchFoilCanvas.addEventListener(
        'touchmove',
        (e) => {
            if (isScratching && e.touches.length > 0) {
                e.preventDefault();
                scratchAt(e.touches[0].clientX, e.touches[0].clientY);
            }
        },
        { passive: false }
    );
    window.addEventListener('touchend', () => {
        isScratching = false;
    });

    function unlockBadgeForUser(levelNum) {
        const badge = LEVEL_BADGES[levelNum];
        if (!badge) return;
        if (!state.user.unlockedBadges.includes(badge.id)) {
            state.user.unlockedBadges.push(badge.id);
            const key = `g0391_badges_${state.user.name.toLowerCase()}`;
            try {
                localStorage.setItem(key, JSON.stringify(state.user.unlockedBadges));
            } catch (e) { }
        }
        updateUserBadgeUI();
    }

    function updateUserBadgeUI() {
        hudBadgesCount.textContent = `Badges: ${state.user.unlockedBadges.length}/3`;
        trophyList.innerHTML = '';
        [1, 2, 3].forEach((lvl) => {
            const b = LEVEL_BADGES[lvl];
            const unlocked = state.user.unlockedBadges.includes(b.id);
            const row = document.createElement('div');
            row.className = `p-2.5 rounded-lg border ${unlocked
                    ? 'bg-slate-900/95 border-amber-400/50 text-white'
                    : 'bg-slate-950/70 border-slate-800 text-slate-500'
                }`;
            row.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-bold text-xs ${unlocked ? 'text-amber-300' : 'text-slate-500'}">
            ${unlocked ? '★' : '🔒'} ${b.title}
          </span>
          <span class="font-mono-tech text-[10px]">LVL 0${lvl}</span>
        </div>
        <div class="text-[11px] mt-0.5">${unlocked ? b.subtitle : 'Complete Level ' + lvl + ' & scratch card to unlock'}</div>
      `;
            trophyList.appendChild(row);
        });
    }

    // =========================================================================
    // 6. LOGIN & PROFILE MANAGEMENT
    // =========================================================================
    let selectedCode = 'QTM';
    let selectedDivision = 'Quantum';

    avatarButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            avatarButtons.forEach((b) => {
                b.classList.remove('active', 'border-cyan-400');
                b.classList.add('border-slate-700');
            });
            btn.classList.add('active', 'border-cyan-400');
            btn.classList.remove('border-slate-700');
            selectedCode = btn.dataset.code || 'QTM';
            selectedDivision = btn.dataset.division || 'Quantum';
        });
    });

    function completeUserLogin(chemistName, code, division) {
        const cleanName = chemistName.trim() || 'Guest Chemist';
        const bestKey = `g0391_best_${cleanName.toLowerCase()}`;
        const badgesKey = `g0391_badges_${cleanName.toLowerCase()}`;
        const savedBest = parseInt(localStorage.getItem(bestKey) || '0', 10) || 0;
        let savedBadges = [];
        try {
            savedBadges = JSON.parse(localStorage.getItem(badgesKey) || '[]') || [];
        } catch (e) { }

        state.user = {
            name: cleanName,
            code,
            division,
            bestScore: savedBest,
            unlockedBadges: savedBadges
        };

        hudUserBadge.textContent = `[${code}] ${cleanName}`;
        hudBestScore.textContent = `Best: ${savedBest.toLocaleString()}`;
        welcomeUserPill.textContent = `[${code}] Welcome, ${cleanName} • ${division} Division`;
        updateUserBadgeUI();

        sound.playLogin();
        loginScreen.classList.add('hidden');
        modalStart.classList.remove('hidden');
        modalOutcome.classList.add('hidden');
        state.phase = 'MENU';
    }

    function recordHighScoreIfNeeded() {
        if (state.score > state.user.bestScore) {
            state.user.bestScore = state.score;
            const storageKey = `g0391_best_${state.user.name.toLowerCase()}`;
            try {
                localStorage.setItem(storageKey, String(state.score));
            } catch (e) { }
            hudBestScore.textContent = `Best: ${state.user.bestScore.toLocaleString()}`;
        }
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawName = inputChemistName.value.trim();
        if (!rawName) {
            loginError.textContent = 'Please enter a Researcher Name or select Guest Mode.';
            loginError.classList.remove('hidden');
            return;
        }
        loginError.classList.add('hidden');
        completeUserLogin(rawName, selectedCode, selectedDivision);
    });

    btnGuestLogin.addEventListener('click', () => {
        loginError.classList.add('hidden');
        completeUserLogin('Guest Chemist', selectedCode, selectedDivision);
    });

    btnLogout.addEventListener('click', () => {
        state.phase = 'LOGIN';
        state.draggingFrom = null;
        codexDrawer.classList.add('hidden');
        trophyDrawer.classList.add('hidden');
        modalOutcome.classList.add('hidden');
        modalStart.classList.add('hidden');
        loginScreen.classList.remove('hidden');
    });

    // =========================================================================
    // 7. UTILITY FUNCTIONS
    // =========================================================================
    function shuffleArray(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function segmentCircleIntersect(x1, y1, x2, y2, cx, cy, r) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lenSq = dx * dx + dy * dy;
        if (lenSq === 0) return Math.hypot(cx - x1, cy - y1) <= r;
        let t = ((cx - x1) * dx + (cy - y1) * dy) / lenSq;
        t = Math.max(0, Math.min(1, t));
        const closestX = x1 + t * dx;
        const closestY = y1 + t * dy;
        return Math.hypot(cx - closestX, cy - closestY) <= r;
    }

    function pointInRect(px, py, rect, pad = 6) {
        return (
            px >= rect.x - pad &&
            px <= rect.x + rect.w + pad &&
            py >= rect.y - pad &&
            py <= rect.y + rect.h + pad
        );
    }

    function spawnParticles(x, y, color, count = 20, speedScale = 1) {
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
            const speed = (65 + Math.random() * 160) * speedScale;
            state.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 2.5 + Math.random() * 3.2,
                color,
                alpha: 1,
                life: 0.45 + Math.random() * 0.35
            });
        }
    }

    function spawnShockwave(x, y, color, maxRadius = 90) {
        state.shockwaves.push({ x, y, radius: 8, maxRadius, color, alpha: 0.9 });
    }

    function spawnFloatingText(x, y, text, color = '#34d399') {
        state.floatingTexts.push({ x, y, text, color, alpha: 1, vy: -42, life: 1.1 });
    }

    function initAmbientMolecules() {
        state.ambientMolecules = [];
        for (let i = 0; i < 12; i++) {
            state.ambientMolecules.push({
                x: Math.random() * state.width,
                y: Math.random() * state.height,
                vx: (Math.random() - 0.5) * 18,
                vy: (Math.random() - 0.5) * 18,
                size: 14 + Math.random() * 16,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.5
            });
        }
    }

    function populateCodex(items) {
        codexList.innerHTML = '';
        items.forEach((el) => {
            const card = document.createElement('div');
            card.className = 'p-2 rounded-lg bg-slate-900/90 border border-slate-800';
            card.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-bold text-white">${el.name} <span class="font-mono-tech text-amber-300">(${el.symbol})</span></span>
          <span class="font-mono-tech text-[10px] text-cyan-300">#${el.atomicNumber} • ${el.atomicMass}</span>
        </div>
        <div class="text-emerald-300 font-semibold text-[11px]">${el.propertyTitle}</div>
      `;
            codexList.appendChild(card);
        });
    }

    // =========================================================================
    // 8. LEVEL SETUP & COMPACT RESPONSIVE NODE LAYOUT
    // =========================================================================
    function initLevel(levelNum) {
        state.level = levelNum;
        state.phase = 'PLAYING';
        state.draggingFrom = null;
        state.stunTimer = 0;
        state.shakeTimer = 0;
        state.particles = [];
        state.shockwaves = [];
        state.floatingTexts = [];
        state.combo = 0;
        state.attempts = 0;
        state.correctLinks = 0;

        if (levelNum === 1) {
            state.score = 0;
            state.elapsed = 0;
            state.timer = 0;
            state.statusBanner = 'LEVEL 1 (TRAINING): Link each Element (left) to its Symbol (center) & Property (right).';
        } else if (levelNum === 2) {
            state.timer = LEVEL_DURATIONS[2];
            state.statusBanner = 'LEVEL 2 (REACTOR): Time your plasma tethers between patrolling Contaminant Ions!';
        } else {
            state.timer = LEVEL_DURATIONS[3];
            state.statusBanner = 'LEVEL 3 (FUSION OVERDRIVE): 6 Elements + Diagonal Gamma Surge Disruptor!';
        }

        const rawItems = ELEMENT_POOLS[`level${levelNum}`] || ELEMENT_POOLS.level1;
        populateCodex(rawItems);

        const elementsOrder = shuffleArray(rawItems);
        const symbolsOrder = shuffleArray(rawItems);
        const propertiesOrder = shuffleArray(rawItems);

        state.elementNodes = elementsOrder.map((item, index) => ({
            ...item,
            index,
            symbolMatched: false,
            propertyMatched: false,
            completed: false,
            pulse: 0,
            x: 0,
            y: 0,
            w: 0,
            h: 0
        }));

        state.symbolNodes = symbolsOrder.map((item, index) => ({
            id: item.id,
            symbol: item.symbol,
            atomicNumber: item.atomicNumber,
            accent: item.accent,
            index,
            matched: false,
            x: 0,
            y: 0,
            w: 0,
            h: 0
        }));

        state.propertyNodes = propertiesOrder.map((item, index) => ({
            id: item.id,
            propertyTitle: item.propertyTitle,
            propertySub: item.propertySub,
            accent: item.accent,
            index,
            matched: false,
            x: 0,
            y: 0,
            w: 0,
            h: 0
        }));

        state.inspectedElement = state.elementNodes[0];

        computeLayout();
        setupBlockers(levelNum);
        updateHUD();

        modalStart.classList.add('hidden');
        modalOutcome.classList.add('hidden');
    }

    function computeLayout() {
        const W = state.width;
        const H = state.height;
        const count = state.elementNodes.length;
        if (count === 0) return;

        const topMargin = 32;
        const bottomMargin = 46;
        const usableH = Math.max(200, H - topMargin - bottomMargin);
        const rowGap = Math.min(12, Math.max(6, usableH * 0.02));
        const cardH = Math.min(82, Math.max(36, (usableH - rowGap * (count - 1)) / count));
        const totalBlockH = cardH * count + rowGap * (count - 1);
        const startY = topMargin + (usableH - totalBlockH) / 2;

        const sidePad = Math.max(12, W * 0.025);
        const elemW = Math.min(230, Math.max(115, W * 0.23));
        const symW = Math.min(130, Math.max(74, W * 0.13));
        const propW = Math.min(275, Math.max(135, W * 0.28));

        const elemX = sidePad;
        const symX = W * 0.45 - symW * 0.5;
        const propX = W - sidePad - propW;

        state.elementNodes.forEach((node, idx) => {
            node.x = elemX;
            node.y = startY + idx * (cardH + rowGap);
            node.w = elemW;
            node.h = cardH;
        });

        state.symbolNodes.forEach((node, idx) => {
            node.x = symX;
            node.y = startY + idx * (cardH + rowGap);
            node.w = symW;
            node.h = cardH;
        });

        state.propertyNodes.forEach((node, idx) => {
            node.x = propX;
            node.y = startY + idx * (cardH + rowGap);
            node.w = propW;
            node.h = cardH;
        });

        if (state.blockers.length > 0) {
            const lane1X = (elemX + elemW + symX) * 0.5;
            const lane2X = (symX + symW + propX) * 0.5;
            if (state.blockers[0]) state.blockers[0].x = lane1X;
            if (state.blockers[1]) state.blockers[1].x = lane2X;
            if (state.blockers[2]) state.blockers[2].x = (lane1X + lane2X) * 0.5;
        }
    }

    function setupBlockers(levelNum) {
        state.blockers = [];
        if (levelNum < 2) return;

        const W = state.width;
        const H = state.height;
        const eNode = state.elementNodes[0];
        const sNode = state.symbolNodes[0];
        const pNode = state.propertyNodes[0];

        const lane1X = (eNode.x + eNode.w + sNode.x) * 0.5;
        const lane2X = (sNode.x + sNode.w + pNode.x) * 0.5;
        const minY = 44;
        const maxY = H - 54;
        const radius = Math.max(13, Math.min(20, W * 0.016));
        const speedBoost = levelNum === 3 ? 1.25 : 1.0;

        state.blockers.push({
            x: lane1X,
            y: minY + 18,
            vx: 0,
            vy: 145 * speedBoost,
            minX: lane1X,
            maxX: lane1X,
            minY,
            maxY,
            radius,
            angle: 0,
            label: 'ION-',
            color: '#f43f5e'
        });

        state.blockers.push({
            x: lane2X,
            y: maxY - 18,
            vx: 0,
            vy: -165 * speedBoost,
            minX: lane2X,
            maxX: lane2X,
            minY,
            maxY,
            radius,
            angle: 1.5,
            label: 'ION+',
            color: '#f43f5e'
        });

        if (W >= 640) {
            state.blockers.push({
                x: (lane1X + lane2X) * 0.5,
                y: (minY + maxY) * 0.5,
                vx: 0,
                vy: 195 * speedBoost,
                minX: (lane1X + lane2X) * 0.5,
                maxX: (lane1X + lane2X) * 0.5,
                minY,
                maxY,
                radius: radius * 0.9,
                angle: 0.7,
                label: 'MAG',
                color: '#fb923c'
            });
        }

        if (levelNum === 3) {
            state.blockers.push({
                x: (lane1X + lane2X) * 0.5,
                y: minY + 30,
                vx: 135,
                vy: 155,
                minX: lane1X - 16,
                maxX: lane2X + 16,
                minY,
                maxY,
                radius: radius * 1.05,
                angle: 2.2,
                label: 'γ-RAY',
                color: '#d946ef'
            });
        }
    }

    // =========================================================================
    // 9. HUD & OUTCOME MODAL WITH SCRATCH-CARD BADGE
    // =========================================================================
    function getMultiplier() {
        return Math.min(3.5, 1.0 + state.combo * 0.25);
    }

    function updateHUD() {
        const total = state.elementNodes.length;
        const completed = state.elementNodes.filter((n) => n.completed).length;

        hudMatches.textContent = `${completed}/${total}`;
        hudScore.textContent = state.score.toLocaleString();
        hudCombo.textContent = `${getMultiplier().toFixed(1)}x`;

        if (state.level === 1) {
            hudLevelBadge.textContent = 'Level 1: Training';
            hudLevelBadge.className =
                'px-1.5 py-0.5 text-[10px] font-mono-tech font-bold uppercase rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30';
            hudTimer.textContent = 'UNTIMED';
            hudTimerBox.classList.remove('timer-critical');
        } else if (state.level === 2) {
            hudLevelBadge.textContent = 'Level 2: Reactor';
            hudLevelBadge.className =
                'px-1.5 py-0.5 text-[10px] font-mono-tech font-bold uppercase rounded bg-amber-500/20 text-amber-300 border border-amber-500/40';
            const sec = Math.max(0, state.timer);
            hudTimer.textContent = `${sec.toFixed(1)}s`;
            hudTimerBox.classList.toggle('timer-critical', sec <= 10.0 && state.phase === 'PLAYING');
        } else {
            hudLevelBadge.textContent = 'Level 3: Overdrive';
            hudLevelBadge.className =
                'px-1.5 py-0.5 text-[10px] font-mono-tech font-bold uppercase rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40';
            const sec = Math.max(0, state.timer);
            hudTimer.textContent = `${sec.toFixed(1)}s`;
            hudTimerBox.classList.toggle('timer-critical', sec <= 10.0 && state.phase === 'PLAYING');
        }
    }

    function showOutcomeModal(type) {
        state.phase = type;
        state.draggingFrom = null;
        codexDrawer.classList.add('hidden');
        trophyDrawer.classList.add('hidden');
        modalOutcome.classList.remove('hidden');

        const accuracy =
            state.attempts > 0 ? Math.round((state.correctLinks / state.attempts) * 100) : 100;
        let rank = 'B';
        if (accuracy >= 95 && state.score >= 1100) rank = 'S+';
        else if (accuracy >= 85) rank = 'A';
        else if (accuracy >= 70) rank = 'B';
        else rank = 'C';

        outcomeScore.textContent = state.score.toLocaleString();
        outcomeAccuracy.textContent = `${accuracy}%`;
        outcomeRank.textContent = rank;
        outcomeActions.innerHTML = '';

        if (type === 'LEVEL_COMPLETE' || type === 'VICTORY') {
            scratchCardSection.classList.remove('hidden');
            setupScratchCardForLevel(state.level);
        } else {
            scratchCardSection.classList.add('hidden');
        }

        if (type === 'LEVEL_COMPLETE') {
            sound.playVictory();
            recordHighScoreIfNeeded();
            const nextLvl = state.level + 1;

            outcomeBadge.textContent = `Level 0${state.level} Cleared`;
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-mono-tech font-bold uppercase tracking-wider mb-1.5';
            outcomeTitle.textContent =
                state.level === 1 ? 'Training Lab Mastered!' : 'Accelerated Reactor Cleared!';
            outcomeDesc.textContent = `Scratch your foil card below to claim your Level 0${state.level} Lab Badge!`;

            const nextBtn = document.createElement('button');
            nextBtn.className =
                'w-full sm:w-auto px-5 py-2.5 rounded-xl btn-primary font-bold text-slate-950 text-xs sm:text-sm cursor-pointer';
            nextBtn.textContent =
                nextLvl === 2 ? 'Proceed to Level 2 →' : 'Enter Level 3: Fusion Overdrive →';
            nextBtn.onclick = () => initLevel(nextLvl);
            outcomeActions.appendChild(nextBtn);
        } else if (type === 'VICTORY') {
            sound.playVictory();
            const timeBonus = Math.round(state.timer * 35);
            state.score += timeBonus;
            recordHighScoreIfNeeded();
            outcomeScore.textContent = state.score.toLocaleString();
            updateHUD();

            outcomeBadge.textContent = 'All 3 Levels Complete';
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-mono-tech font-bold uppercase tracking-wider mb-1.5';
            outcomeTitle.textContent = 'Fusion Overdrive Mastered!';
            outcomeDesc.textContent = `Time Bonus: +${timeBonus} pts! Scratch your Mythic Quantum Alchemist Badge below!`;

            const replayBtn = document.createElement('button');
            replayBtn.className =
                'w-full sm:w-auto px-5 py-2.5 rounded-xl btn-primary font-bold text-slate-950 text-xs sm:text-sm cursor-pointer';
            replayBtn.textContent = 'Play 3-Level Campaign Again';
            replayBtn.onclick = () => initLevel(1);
            outcomeActions.appendChild(replayBtn);
        } else if (type === 'GAME_OVER') {
            sound.playError();
            recordHighScoreIfNeeded();
            outcomeBadge.textContent = 'Containment Timeout';
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-[11px] font-mono-tech font-bold uppercase tracking-wider mb-1.5';
            outcomeTitle.textContent = `Level 0${state.level} Timed Out!`;
            const completed = state.elementNodes.filter((n) => n.completed).length;
            outcomeDesc.textContent = `${state.user.name} synthesized ${completed} of ${state.elementNodes.length} elements before time ran out.`;

            const retryBtn = document.createElement('button');
            retryBtn.className =
                'w-full sm:w-auto px-5 py-2.5 rounded-xl btn-primary font-bold text-slate-950 text-xs sm:text-sm cursor-pointer';
            retryBtn.textContent = `Retry Level ${state.level}`;
            retryBtn.onclick = () => initLevel(state.level);

            const menuBtn = document.createElement('button');
            menuBtn.className =
                'w-full sm:w-auto px-4 py-2.5 rounded-xl btn-secondary font-semibold text-slate-200 text-xs sm:text-sm cursor-pointer';
            menuBtn.textContent = 'Stage Select';
            menuBtn.onclick = () => {
                modalOutcome.classList.add('hidden');
                modalStart.classList.remove('hidden');
                state.phase = 'MENU';
            };

            outcomeActions.appendChild(retryBtn);
            outcomeActions.appendChild(menuBtn);
        }
    }

    // =========================================================================
    // 10. INPUT HANDLING (Mouse & Touch Drag / Click-to-Link)
    // =========================================================================
    function getCanvasCoords(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function handlePointerDown(clientX, clientY) {
        if (state.phase !== 'PLAYING' || state.stunTimer > 0) return;

        sound.ensureContext();
        const pos = getCanvasCoords(clientX, clientY);
        state.pointer.x = pos.x;
        state.pointer.y = pos.y;
        state.pointer.active = true;

        for (const elNode of state.elementNodes) {
            if (pointInRect(pos.x, pos.y, elNode, 6)) {
                state.inspectedElement = elNode;
                if (!elNode.completed) {
                    state.draggingFrom = elNode;
                    sound.playPickup();
                    return;
                }
            }
        }

        if (state.draggingFrom) evaluateTargetDrop(pos.x, pos.y);
    }

    function handlePointerMove(clientX, clientY) {
        const pos = getCanvasCoords(clientX, clientY);
        state.pointer.x = pos.x;
        state.pointer.y = pos.y;

        state.hoveredElement = null;
        for (const elNode of state.elementNodes) {
            if (pointInRect(pos.x, pos.y, elNode, 4)) {
                state.hoveredElement = elNode;
                if (!state.draggingFrom) state.inspectedElement = elNode;
                break;
            }
        }
    }

    function handlePointerUp(clientX, clientY) {
        if (state.phase !== 'PLAYING' || !state.draggingFrom) {
            state.pointer.active = false;
            return;
        }

        const pos = getCanvasCoords(clientX, clientY);
        state.pointer.x = pos.x;
        state.pointer.y = pos.y;
        state.pointer.active = false;

        if (pointInRect(pos.x, pos.y, state.draggingFrom, 4)) return;
        evaluateTargetDrop(pos.x, pos.y);
    }

    function evaluateTargetDrop(px, py) {
        const source = state.draggingFrom;
        if (!source) return;

        for (const symNode of state.symbolNodes) {
            if (pointInRect(px, py, symNode, 8)) {
                state.attempts++;
                if (symNode.id === source.id && !source.symbolMatched) {
                    source.symbolMatched = true;
                    symNode.matched = true;
                    state.correctLinks++;
                    const mult = getMultiplier();
                    state.combo++;
                    const pts = Math.round(100 * mult);
                    state.score += pts;
                    recordHighScoreIfNeeded();
                    const cx = symNode.x + symNode.w / 2;
                    const cy = symNode.y + symNode.h / 2;
                    spawnParticles(cx, cy, source.accent, 18);
                    spawnShockwave(cx, cy, '#fbbf24', 70);
                    spawnFloatingText(cx, symNode.y, `+${pts} SYMBOL (${mult.toFixed(1)}x)`, '#fbbf24');
                    checkElementCompletion(source);
                } else if (symNode.id === source.id && source.symbolMatched) {
                    state.statusBanner = `${source.name}'s symbol (${source.symbol}) is already bonded! Connect its Property.`;
                } else {
                    triggerMismatch(px, py, `${source.name} does not match symbol "${symNode.symbol}"!`);
                }
                state.draggingFrom = null;
                updateHUD();
                return;
            }
        }

        for (const propNode of state.propertyNodes) {
            if (pointInRect(px, py, propNode, 8)) {
                state.attempts++;
                if (propNode.id === source.id && !source.propertyMatched) {
                    source.propertyMatched = true;
                    propNode.matched = true;
                    state.correctLinks++;
                    const mult = getMultiplier();
                    state.combo++;
                    const pts = Math.round(120 * mult);
                    state.score += pts;
                    recordHighScoreIfNeeded();
                    const cx = propNode.x + propNode.w / 2;
                    const cy = propNode.y + propNode.h / 2;
                    spawnParticles(cx, cy, source.accent, 18);
                    spawnShockwave(cx, cy, '#34d399', 80);
                    spawnFloatingText(cx, propNode.y, `+${pts} PROPERTY (${mult.toFixed(1)}x)`, '#34d399');
                    checkElementCompletion(source);
                } else if (propNode.id === source.id && source.propertyMatched) {
                    state.statusBanner = `${source.name}'s property is already bonded! Connect its Symbol.`;
                } else {
                    triggerMismatch(px, py, `Incorrect property match for ${source.name}!`);
                }
                state.draggingFrom = null;
                updateHUD();
                return;
            }
        }

        state.draggingFrom = null;
    }

    function checkElementCompletion(elNode) {
        if (elNode.symbolMatched && elNode.propertyMatched && !elNode.completed) {
            elNode.completed = true;
            elNode.pulse = 1.0;
            const bonus = Math.round(150 * getMultiplier());
            state.score += bonus;
            recordHighScoreIfNeeded();
            sound.playFullMatch();
            const cx = elNode.x + elNode.w / 2;
            const cy = elNode.y + elNode.h / 2;
            spawnParticles(cx, cy, '#34d399', 30, 1.2);
            spawnShockwave(cx, cy, '#38bdf8', 105);
            spawnFloatingText(cx, elNode.y - 6, `SYNTHESIZED! +${bonus}`, '#38bdf8');
            state.statusBanner = `FACT: ${elNode.fact}`;

            if (state.elementNodes.every((n) => n.completed)) {
                setTimeout(() => {
                    showOutcomeModal(state.level < 3 ? 'LEVEL_COMPLETE' : 'VICTORY');
                }, 500);
            }
        } else {
            sound.playPartialMatch();
            const needed = !elNode.symbolMatched ? 'Symbol' : 'Property';
            state.statusBanner = `Partial bond formed for ${elNode.name}! Now connect its ${needed}.`;
        }
    }

    function triggerMismatch(x, y, message) {
        state.combo = 0;
        state.shakeTimer = 0.24;
        sound.playError();
        spawnParticles(x, y, '#fb7185', 15, 0.9);
        spawnShockwave(x, y, '#fb7185', 60);
        spawnFloatingText(x, y - 8, 'BOND REJECTED', '#fb7185');
        state.statusBanner = message;
    }

    function triggerBlockerCollision(x, y, label) {
        state.draggingFrom = null;
        state.pointer.active = false;
        state.stunTimer = 0.52;
        state.shakeTimer = 0.32;
        state.combo = 0;
        state.attempts++;
        sound.playZap();
        spawnParticles(x, y, '#f43f5e', 26, 1.25);
        spawnShockwave(x, y, '#f43f5e', 110);
        spawnFloatingText(x, y - 10, `${label} DISRUPTION!`, '#f43f5e');
        state.statusBanner = `${label} hazard snapped your plasma beam! Wait for a clear gap.`;
        updateHUD();
    }

    canvas.addEventListener('mousedown', (e) => handlePointerDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => handlePointerMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', (e) => handlePointerUp(e.clientX, e.clientY));

    canvas.addEventListener(
        'touchstart',
        (e) => {
            if (e.touches.length > 0) {
                e.preventDefault();
                handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
            }
        },
        { passive: false }
    );
    window.addEventListener(
        'touchmove',
        (e) => {
            if (e.touches.length > 0) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        },
        { passive: true }
    );
    window.addEventListener('touchend', (e) => {
        if (e.changedTouches.length > 0) handlePointerUp(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
    });

    document.getElementById('btn-start-l1').addEventListener('click', () => initLevel(1));
    document.getElementById('btn-start-l2').addEventListener('click', () => initLevel(2));
    document.getElementById('btn-start-l3').addEventListener('click', () => initLevel(3));

    btnRestart.addEventListener('click', () => {
        if (state.phase === 'LOGIN') return;
        initLevel(state.phase === 'MENU' ? 1 : state.level);
    });

    btnAudio.addEventListener('click', () => {
        const muted = sound.toggleMute();
        iconSoundOn.classList.toggle('hidden', muted);
        iconSoundOff.classList.toggle('hidden', !muted);
    });

    btnCodex.addEventListener('click', () => {
        trophyDrawer.classList.add('hidden');
        codexDrawer.classList.toggle('hidden');
    });
    btnCloseCodex.addEventListener('click', () => codexDrawer.classList.add('hidden'));

    btnTrophy.addEventListener('click', () => {
        codexDrawer.classList.add('hidden');
        updateUserBadgeUI();
        trophyDrawer.classList.toggle('hidden');
    });
    btnCloseTrophy.addEventListener('click', () => trophyDrawer.classList.add('hidden'));

    // =========================================================================
    // 11. SIMULATION UPDATE LOOP
    // =========================================================================
    function update(dt) {
        if (state.phase === 'LOGIN') {
            updateAndRenderLoginLattice(dt);
            return;
        }

        if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
        if (state.stunTimer > 0) state.stunTimer = Math.max(0, state.stunTimer - dt);

        for (const m of state.ambientMolecules) {
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            m.angle += m.spin * dt;
            if (m.x < -30) m.x = state.width + 30;
            if (m.x > state.width + 30) m.x = -30;
            if (m.y < -30) m.y = state.height + 30;
            if (m.y > state.height + 30) m.y = -30;
        }

        for (let i = state.particles.length - 1; i >= 0; i--) {
            const p = state.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 0.94;
            p.vy *= 0.94;
            p.life -= dt;
            p.alpha = Math.max(0, p.life * 1.6);
            if (p.life <= 0) state.particles.splice(i, 1);
        }

        for (let i = state.shockwaves.length - 1; i >= 0; i--) {
            const sw = state.shockwaves[i];
            sw.radius += (sw.maxRadius - sw.radius) * 7.5 * dt + 60 * dt;
            sw.alpha -= 1.8 * dt;
            if (sw.alpha <= 0) state.shockwaves.splice(i, 1);
        }

        for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
            const ft = state.floatingTexts[i];
            ft.y += ft.vy * dt;
            ft.life -= dt;
            ft.alpha = Math.min(1, ft.life * 1.4);
            if (ft.life <= 0) state.floatingTexts.splice(i, 1);
        }

        for (const el of state.elementNodes) {
            if (el.pulse > 0) el.pulse = Math.max(0, el.pulse - dt * 1.8);
        }

        if (state.phase !== 'PLAYING') return;

        if (state.level === 1) {
            state.elapsed += dt;
        } else {
            state.timer -= dt;
            if (state.timer <= 0) {
                state.timer = 0;
                updateHUD();
                showOutcomeModal('GAME_OVER');
                return;
            }
            updateHUD();
        }

        for (const b of state.blockers) {
            b.x += (b.vx || 0) * dt;
            b.y += b.vy * dt;
            b.angle += 2.8 * dt;

            if (b.vx) {
                if (b.x - b.radius < b.minX) {
                    b.x = b.minX + b.radius;
                    b.vx = Math.abs(b.vx);
                } else if (b.x + b.radius > b.maxX) {
                    b.x = b.maxX - b.radius;
                    b.vx = -Math.abs(b.vx);
                }
            }

            if (b.y - b.radius < b.minY) {
                b.y = b.minY + b.radius;
                b.vy = Math.abs(b.vy);
            } else if (b.y + b.radius > b.maxY) {
                b.y = b.maxY - b.radius;
                b.vy = -Math.abs(b.vy);
            }

            if (state.draggingFrom) {
                const startX = state.draggingFrom.x + state.draggingFrom.w;
                const startY = state.draggingFrom.y + state.draggingFrom.h * 0.5;
                const endX = state.pointer.x;
                const endY = state.pointer.y;

                if (segmentCircleIntersect(startX, startY, endX, endY, b.x, b.y, b.radius + 3)) {
                    triggerBlockerCollision(b.x, b.y, b.label);
                    break;
                }
            }
        }
    }

    // =========================================================================
    // 12. 2D CANVAS RENDERER
    // =========================================================================
    function drawRoundedRect(x, y, w, h, r) {
        const radius = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.arcTo(x + w, y, x + w, y + h, radius);
        ctx.arcTo(x + w, y + h, x, y + h, radius);
        ctx.arcTo(x, y + h, x, y, radius);
        ctx.arcTo(x, y, x + w, y, radius);
        ctx.closePath();
    }

    function drawHexagon(cx, cy, r, angle) {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = angle + (Math.PI / 3) * i;
            const x = cx + Math.cos(a) * r;
            const y = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
    }

    function renderBackgroundAndBohrAtom() {
        const W = state.width;
        const H = state.height;
        const now = performance.now() * 0.001;

        ctx.clearRect(0, 0, W, H);

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.045)';
        ctx.lineWidth = 1;
        const step = 44;
        for (let x = (W % step) / 2; x < W; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, H);
            ctx.stroke();
        }
        for (let y = (H % step) / 2; y < H; y += step) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
            ctx.stroke();
        }

        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
        ctx.lineWidth = 1.2;
        for (const m of state.ambientMolecules) {
            drawHexagon(m.x, m.y, m.size, m.angle);
            ctx.stroke();
        }
        ctx.restore();

        const activeEl = state.draggingFrom || state.hoveredElement || state.inspectedElement;
        if (activeEl && W >= 540) {
            const atomX = W * 0.45;
            const atomY = H * 0.5;
            const baseR = Math.min(W, H) * 0.07;
            const shellSpacing = activeEl.shells.length > 4 ? 14 : 20;

            ctx.save();
            ctx.globalAlpha = state.draggingFrom ? 0.34 : 0.2;

            const nGrad = ctx.createRadialGradient(atomX, atomY, 2, atomX, atomY, 20);
            nGrad.addColorStop(0, activeEl.accent);
            nGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = nGrad;
            ctx.beginPath();
            ctx.arc(atomX, atomY, 20, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(atomX, atomY, 9, 0, Math.PI * 2);
            ctx.fillStyle = activeEl.accent;
            ctx.fill();

            activeEl.shells.forEach((electronCount, shellIdx) => {
                const orbitR = baseR + shellIdx * shellSpacing;
                ctx.beginPath();
                ctx.arc(atomX, atomY, orbitR, 0, Math.PI * 2);
                ctx.strokeStyle = activeEl.accent;
                ctx.lineWidth = 1.2;
                ctx.stroke();

                const speed = (shellIdx % 2 === 0 ? 1 : -1) * (1.15 - shellIdx * 0.12);
                const visibleElectrons = Math.min(electronCount, 18);
                for (let e = 0; e < visibleElectrons; e++) {
                    const theta = now * speed + (Math.PI * 2 * e) / visibleElectrons;
                    const ex = atomX + Math.cos(theta) * orbitR;
                    const ey = atomY + Math.sin(theta) * orbitR;

                    ctx.beginPath();
                    ctx.arc(ex, ey, 3, 0, Math.PI * 2);
                    ctx.fillStyle = '#ffffff';
                    ctx.fill();
                }
            });

            const outerR = baseR + (activeEl.shells.length - 1) * shellSpacing;
            ctx.font = '700 10.5px "JetBrains Mono", monospace';
            ctx.fillStyle = activeEl.accent;
            ctx.textAlign = 'center';
            ctx.fillText(
                `BOHR SHELLS: ${activeEl.name.toUpperCase()} (${activeEl.shells.join('-')} e⁻) • ${activeEl.atomicMass}`,
                atomX,
                atomY + outerR + 18
            );
            ctx.restore();
        }

        if (state.elementNodes.length > 0) {
            const headerY = Math.max(18, state.elementNodes[0].y - 10);
            ctx.font = '700 10.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';

            const e0 = state.elementNodes[0];
            const s0 = state.symbolNodes[0];
            const p0 = state.propertyNodes[0];

            ctx.fillStyle = '#38bdf8';
            ctx.fillText('01. ELEMENTS', e0.x + e0.w / 2, headerY);

            ctx.fillStyle = '#fbbf24';
            ctx.fillText('02. SYMBOLS', s0.x + s0.w / 2, headerY);

            ctx.fillStyle = '#34d399';
            ctx.fillText('03. PROPERTIES', p0.x + p0.w / 2, headerY);
        }
    }

    function drawEnergyBeam(x1, y1, x2, y2, color, isDashed = false) {
        ctx.save();
        const midX = (x1 + x2) * 0.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(midX, y1, midX, y2, x2, y2);

        if (isDashed) {
            ctx.setLineDash([8, 5]);
            ctx.lineDashOffset = -performance.now() * 0.05;
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = isDashed ? 3.5 : 4;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.globalAlpha = 0.8;
        ctx.stroke();
        ctx.restore();
    }

    function renderConnections() {
        for (const elNode of state.elementNodes) {
            const sx = elNode.x + elNode.w;
            const sy = elNode.y + elNode.h * 0.5;

            if (elNode.symbolMatched) {
                const sym = state.symbolNodes.find((s) => s.id === elNode.id);
                if (sym) drawEnergyBeam(sx, sy, sym.x, sym.y + sym.h * 0.5, elNode.accent, false);
            }

            if (elNode.propertyMatched) {
                const prop = state.propertyNodes.find((p) => p.id === elNode.id);
                if (prop) {
                    const sym = state.symbolNodes.find((s) => s.id === elNode.id);
                    const startX = elNode.symbolMatched && sym ? sym.x + sym.w : sx;
                    const startY = elNode.symbolMatched && sym ? sym.y + sym.h * 0.5 : sy;
                    drawEnergyBeam(startX, startY, prop.x, prop.y + prop.h * 0.5, '#34d399', false);
                }
            }
        }

        if (state.draggingFrom && state.phase === 'PLAYING') {
            const src = state.draggingFrom;
            const startX = src.x + src.w;
            const startY = src.y + src.h * 0.5;
            drawEnergyBeam(startX, startY, state.pointer.x, state.pointer.y, src.accent, true);

            ctx.save();
            ctx.beginPath();
            ctx.arc(state.pointer.x, state.pointer.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = src.accent;
            ctx.shadowColor = src.accent;
            ctx.shadowBlur = 14;
            ctx.fill();
            ctx.restore();
        }
    }

    function renderNodes() {
        const compact = state.width < 680 || state.height < 540 || state.elementNodes.length >= 6;

        for (const node of state.elementNodes) {
            const isSelected = state.draggingFrom && state.draggingFrom.id === node.id;
            const isHovered = state.hoveredElement && state.hoveredElement.id === node.id;

            ctx.save();
            if (node.pulse > 0) {
                ctx.shadowColor = '#34d399';
                ctx.shadowBlur = 22 * node.pulse;
            } else if (isSelected || isHovered) {
                ctx.shadowColor = node.accent;
                ctx.shadowBlur = 16;
            }

            drawRoundedRect(node.x, node.y, node.w, node.h, 10);
            ctx.fillStyle = node.completed
                ? 'rgba(6, 78, 59, 0.58)'
                : isSelected || isHovered
                    ? 'rgba(30, 41, 59, 0.98)'
                    : 'rgba(13, 21, 38, 0.92)';
            ctx.fill();

            ctx.lineWidth = node.completed || isSelected ? 2 : 1.2;
            ctx.strokeStyle = node.completed
                ? '#34d399'
                : isSelected || isHovered
                    ? node.accent
                    : 'rgba(148, 163, 184, 0.28)';
            ctx.stroke();
            ctx.restore();

            ctx.save();
            drawRoundedRect(node.x + 3.5, node.y + 4, 3.5, node.h - 8, 2);
            ctx.fillStyle = node.completed ? '#34d399' : node.accent;
            ctx.fill();
            ctx.restore();

            ctx.font = `700 ${compact ? 9.5 : 10.5}px "JetBrains Mono", monospace`;
            ctx.fillStyle = node.accent;
            ctx.textAlign = 'left';
            ctx.fillText(
                compact ? `#${node.atomicNumber}` : `#${node.atomicNumber} • ${node.atomicMass}`,
                node.x + 13,
                node.y + (compact ? 14 : 18)
            );

            ctx.font = `800 ${compact ? 13 : 15}px "Inter", sans-serif`;
            ctx.fillStyle = '#f8fafc';
            ctx.fillText(node.name, node.x + 13, node.y + (compact ? 30 : 38));

            if (!compact && node.h >= 60) {
                ctx.font = '500 10px "Inter", sans-serif';
                ctx.fillStyle = '#94a3b8';
                ctx.fillText(node.category, node.x + 13, node.y + 53);
            }

            const dotY = node.y + node.h - (compact ? 8 : 10);
            ctx.beginPath();
            ctx.arc(node.x + node.w - 24, dotY, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = node.symbolMatched ? '#fbbf24' : 'rgba(148,163,184,0.25)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(node.x + node.w - 14, dotY, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = node.propertyMatched ? '#34d399' : 'rgba(148,163,184,0.25)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(node.x + node.w, node.y + node.h * 0.5, 5, 0, Math.PI * 2);
            ctx.fillStyle = node.completed ? '#34d399' : node.accent;
            ctx.fill();
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.4;
            ctx.stroke();
        }

        for (const sym of state.symbolNodes) {
            ctx.save();
            drawRoundedRect(sym.x, sym.y, sym.w, sym.h, 10);
            ctx.fillStyle = sym.matched ? 'rgba(120, 53, 15, 0.48)' : 'rgba(13, 21, 38, 0.92)';
            ctx.fill();
            ctx.lineWidth = sym.matched ? 2 : 1.2;
            ctx.strokeStyle = sym.matched ? '#fbbf24' : 'rgba(251, 191, 36, 0.35)';
            ctx.stroke();
            ctx.restore();

            ctx.font = `800 ${compact ? 17 : 22}px "JetBrains Mono", monospace`;
            ctx.fillStyle = sym.matched ? '#fde68a' : '#fbbf24';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sym.symbol, sym.x + sym.w * 0.5, sym.y + sym.h * 0.5);
            ctx.textBaseline = 'alphabetic';

            ctx.beginPath();
            ctx.arc(sym.x, sym.y + sym.h * 0.5, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = sym.matched ? '#fbbf24' : '#64748b';
            ctx.fill();
        }

        for (const prop of state.propertyNodes) {
            ctx.save();
            drawRoundedRect(prop.x, prop.y, prop.w, prop.h, 10);
            ctx.fillStyle = prop.matched ? 'rgba(6, 78, 59, 0.54)' : 'rgba(13, 21, 38, 0.92)';
            ctx.fill();
            ctx.lineWidth = prop.matched ? 2 : 1.2;
            ctx.strokeStyle = prop.matched ? '#34d399' : 'rgba(52, 211, 153, 0.32)';
            ctx.stroke();
            ctx.restore();

            ctx.textAlign = 'left';
            ctx.font = `700 ${compact ? 10.5 : 12.5}px "Inter", sans-serif`;
            ctx.fillStyle = prop.matched ? '#a7f3d0' : '#f1f5f9';
            ctx.fillText(
                prop.propertyTitle,
                prop.x + 12,
                prop.y + (compact ? prop.h * 0.44 : prop.h * 0.42),
                prop.w - 20
            );

            ctx.font = `500 ${compact ? 9 : 10}px "JetBrains Mono", monospace`;
            ctx.fillStyle = prop.matched ? '#6ee7b7' : '#94a3b8';
            ctx.fillText(
                prop.propertySub,
                prop.x + 12,
                prop.y + (compact ? prop.h * 0.78 : prop.h * 0.74),
                prop.w - 20
            );

            ctx.beginPath();
            ctx.arc(prop.x, prop.y + prop.h * 0.5, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = prop.matched ? '#34d399' : '#64748b';
            ctx.fill();
        }
    }

    function renderBlockers() {
        for (const b of state.blockers) {
            ctx.save();
            ctx.translate(b.x, b.y);

            const baseColor = b.color || '#f43f5e';
            const grad = ctx.createRadialGradient(0, 0, b.radius * 0.2, 0, 0, b.radius * 1.7);
            grad.addColorStop(0, baseColor + '88');
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, b.radius * 1.7, 0, Math.PI * 2);
            ctx.fill();

            ctx.save();
            ctx.rotate(b.angle);
            ctx.strokeStyle = baseColor;
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, b.radius + 3, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            ctx.beginPath();
            ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
            ctx.fillStyle = b.label === 'γ-RAY' ? '#581c87' : '#881337';
            ctx.fill();
            ctx.lineWidth = 1.8;
            ctx.strokeStyle = '#fda4af';
            ctx.stroke();

            ctx.font = '800 8px "JetBrains Mono", monospace';
            ctx.fillStyle = '#ffe4e6';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(b.label, 0, 0);

            ctx.restore();
        }
    }

    function renderEffectsAndStatus() {
        for (const sw of state.shockwaves) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, sw.alpha);
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
            ctx.strokeStyle = sw.color;
            ctx.lineWidth = 2.2;
            ctx.stroke();
            ctx.restore();
        }

        for (const p of state.particles) {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        for (const ft of state.floatingTexts) {
            ctx.save();
            ctx.globalAlpha = ft.alpha;
            ctx.font = '800 11.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = ft.color;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
            ctx.shadowBlur = 5;
            ctx.fillText(ft.text, ft.x, ft.y);
            ctx.restore();
        }

        const W = state.width;
        const H = state.height;
        const barH = 30;
        const barY = H - barH - 8;
        const barX = Math.max(12, W * 0.025);
        const barW = W - barX * 2;

        ctx.save();
        drawRoundedRect(barX, barY, barW, barH, 8);
        ctx.fillStyle =
            state.stunTimer > 0 ? 'rgba(136, 19, 55, 0.88)' : 'rgba(11, 19, 36, 0.92)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle =
            state.stunTimer > 0 ? 'rgba(251, 113, 133, 0.65)' : 'rgba(56, 189, 248, 0.28)';
        ctx.stroke();

        ctx.font = `${W < 640 ? 10.5 : 12}px "Inter", sans-serif`;
        ctx.fillStyle = state.stunTimer > 0 ? '#fecdd3' : '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(state.statusBanner, W * 0.5, barY + barH * 0.5, barW - 20);
        ctx.restore();
    }

    function render() {
        ctx.save();
        if (state.shakeTimer > 0) {
            const mag = state.shakeTimer * 16;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
        }

        renderBackgroundAndBohrAtom();
        renderConnections();
        renderNodes();
        renderBlockers();
        renderEffectsAndStatus();

        ctx.restore();
    }

    // =========================================================================
    // 13. RESIZE & MAIN ANIMATION LOOP
    // =========================================================================
    function resizeCanvas() {
        const rect = wrapper.getBoundingClientRect();
        state.width = Math.max(320, rect.width);
        state.height = Math.max(320, rect.height);
        state.dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(state.width * state.dpr);
        canvas.height = Math.floor(state.height * state.dpr);
        ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

        if (loginBgCanvas) {
            loginBgCanvas.width = window.innerWidth;
            loginBgCanvas.height = window.innerHeight;
        }

        computeLayout();
    }

    let lastTimestamp = 0;
    function gameLoop(timestamp) {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
        lastTimestamp = timestamp;

        update(dt);
        if (state.phase !== 'LOGIN') {
            render();
        }

        requestAnimationFrame(gameLoop);
    }

    window.addEventListener('resize', resizeCanvas);

    window.onload = function () {
        resizeCanvas();
        initLoginLattice();
        initAmbientMolecules();
        const previewItems = ELEMENT_POOLS.level1;
        populateCodex(previewItems);

        state.elementNodes = previewItems.map((item, idx) => ({
            ...item,
            index: idx,
            symbolMatched: false,
            propertyMatched: false,
            completed: false,
            pulse: 0,
            x: 0,
            y: 0,
            w: 0,
            h: 0
        }));
        state.symbolNodes = previewItems.map((item, idx) => ({
            id: item.id,
            symbol: item.symbol,
            atomicNumber: item.atomicNumber,
            accent: item.accent,
            index: idx,
            matched: false,
            x: 0,
            y: 0,
            w: 0,
            h: 0
        }));
        state.propertyNodes = previewItems.map((item, idx) => ({
            id: item.id,
            propertyTitle: item.propertyTitle,
            propertySub: item.propertySub,
            accent: item.accent,
            index: idx,
            matched: false,
            x: 0,
            y: 0,
            w: 0,
            h: 0
        }));
        state.inspectedElement = state.elementNodes[0];
        computeLayout();
        requestAnimationFrame(gameLoop);
    };
})();
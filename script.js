/**
 * G0391: Chemistry Match — Quantum Lab Edition
 * Features:
 * - Researcher Login Portal with Division Badges, Session Persistence & Best Score Tracking
 * - Three Full Playable Levels:
 *   - Level 1: Training Lab (4 Elements, Untimed)
 *   - Level 2: Accelerated Reactor (5 Elements, 45s Timer + Vertical Contaminant Ions)
 *   - Level 3: Fusion Overdrive (6 Elements, 50s Timer + Vertical Ions + Diagonal Gamma Surge Blocker)
 * - Live Animated Bohr Atom Electron Shell Visualizer + Catalyst Surge Multiplier + Shockwaves
 */

(function () {
    'use strict';

    // =========================================================================
    // 1. CHEMISTRY ELEMENT DATABASE (Levels 1, 2 & 3)
    // =========================================================================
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

    // Login DOM
    const loginScreen = document.getElementById('login-screen');
    const loginForm = document.getElementById('login-form');
    const inputChemistName = document.getElementById('input-chemist-name');
    const inputLabCode = document.getElementById('input-lab-code');
    const loginError = document.getElementById('login-error');
    const avatarButtons = document.querySelectorAll('.avatar-chip');
    const btnGuestLogin = document.getElementById('btn-guest-login');
    const btnLogout = document.getElementById('btn-logout');
    const welcomeUserPill = document.getElementById('welcome-user-pill');

    // HUD DOM
    const hudUserBadge = document.getElementById('hud-user-badge');
    const hudBestScore = document.getElementById('hud-best-score');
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

    // Modals
    const modalStart = document.getElementById('modal-start');
    const modalOutcome = document.getElementById('modal-outcome');
    const outcomeBadge = document.getElementById('outcome-badge');
    const outcomeTitle = document.getElementById('outcome-title');
    const outcomeDesc = document.getElementById('outcome-desc');
    const outcomeScore = document.getElementById('outcome-score');
    const outcomeAccuracy = document.getElementById('outcome-accuracy');
    const outcomeRank = document.getElementById('outcome-rank');
    const outcomeActions = document.getElementById('outcome-actions');

    const LEVEL_DURATIONS = {
        1: 0,
        2: 45.0,
        3: 50.0
    };

    const state = {
        user: {
            name: 'Guest Chemist',
            badge: '⚛️',
            division: 'Quantum',
            bestScore: 0
        },
        phase: 'LOGIN', // 'LOGIN' | 'MENU' | 'PLAYING' | 'LEVEL_COMPLETE' | 'GAME_OVER' | 'VICTORY'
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
    // 4. LOGIN & PROFILE MANAGEMENT
    // =========================================================================
    let selectedBadge = '⚛️';
    let selectedDivision = 'Quantum';

    avatarButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            avatarButtons.forEach((b) => {
                b.classList.remove('active', 'border-cyan-400');
                b.classList.add('border-slate-700/80');
            });
            btn.classList.add('active', 'border-cyan-400');
            btn.classList.remove('border-slate-700/80');
            selectedBadge = btn.dataset.badge || '⚛️';
            selectedDivision = btn.dataset.division || 'Quantum';
        });
    });

    function completeUserLogin(chemistName, badge, division) {
        const cleanName = chemistName.trim() || 'Guest Chemist';
        const storageKey = `g0391_best_${cleanName.toLowerCase()}`;
        const savedBest = parseInt(localStorage.getItem(storageKey) || '0', 10) || 0;

        state.user = {
            name: cleanName,
            badge,
            division,
            bestScore: savedBest
        };

        hudUserBadge.textContent = `${badge} ${cleanName} (${division})`;
        hudBestScore.textContent = `Best: ${savedBest.toLocaleString()}`;
        welcomeUserPill.textContent = `${badge} Welcome, ${cleanName} • ${division} Division`;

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
            loginError.textContent = 'Please enter a Researcher Name or select Guest Chemist.';
            loginError.classList.remove('hidden');
            return;
        }
        loginError.classList.add('hidden');
        completeUserLogin(rawName, selectedBadge, selectedDivision);
    });

    btnGuestLogin.addEventListener('click', () => {
        loginError.classList.add('hidden');
        completeUserLogin('Guest Chemist', selectedBadge, selectedDivision);
    });

    btnLogout.addEventListener('click', () => {
        state.phase = 'LOGIN';
        state.draggingFrom = null;
        codexDrawer.classList.add('hidden');
        modalOutcome.classList.add('hidden');
        modalStart.classList.add('hidden');
        loginScreen.classList.remove('hidden');
    });

    // =========================================================================
    // 5. UTILITY FUNCTIONS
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

    function spawnParticles(x, y, color, count = 22, speedScale = 1) {
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
            const speed = (65 + Math.random() * 165) * speedScale;
            state.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: 2.5 + Math.random() * 3.5,
                color,
                alpha: 1,
                life: 0.45 + Math.random() * 0.4
            });
        }
    }

    function spawnShockwave(x, y, color, maxRadius = 95) {
        state.shockwaves.push({
            x,
            y,
            radius: 8,
            maxRadius,
            color,
            alpha: 0.9
        });
    }

    function spawnFloatingText(x, y, text, color = '#34d399') {
        state.floatingTexts.push({
            x,
            y,
            text,
            color,
            alpha: 1,
            vy: -44,
            life: 1.15
        });
    }

    function initAmbientMolecules() {
        state.ambientMolecules = [];
        for (let i = 0; i < 14; i++) {
            state.ambientMolecules.push({
                x: Math.random() * state.width,
                y: Math.random() * state.height,
                vx: (Math.random() - 0.5) * 18,
                vy: (Math.random() - 0.5) * 18,
                size: 14 + Math.random() * 18,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.5
            });
        }
    }

    function populateCodex(items) {
        codexList.innerHTML = '';
        items.forEach((el) => {
            const card = document.createElement('div');
            card.className = 'p-2.5 rounded-lg bg-slate-900/90 border border-slate-800';
            card.innerHTML = `
        <div class="flex items-center justify-between mb-1">
          <span class="font-bold text-white">${el.name} <span class="font-mono-tech text-amber-300">(${el.symbol})</span></span>
          <span class="font-mono-tech text-[11px] text-cyan-300">#${el.atomicNumber} • ${el.atomicMass}</span>
        </div>
        <div class="text-emerald-300 font-semibold text-[11px]">${el.propertyTitle}</div>
        <div class="text-slate-400 text-[10px] mt-0.5">Shells: ${el.shells.join('-')} e⁻</div>
      `;
            codexList.appendChild(card);
        });
    }

    // =========================================================================
    // 6. LEVEL SETUP & RESPONSIVE NODE LAYOUT (Levels 1, 2 & 3)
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
            state.statusBanner = 'LEVEL 3 (FUSION OVERDRIVE): 6 Elements + Diagonal Gamma Surge Disruptor! Stay sharp!';
        }

        const poolKey = `level${levelNum}`;
        const rawItems = ELEMENT_POOLS[poolKey] || ELEMENT_POOLS.level1;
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

        const topMargin = Math.max(42, H * 0.075);
        const bottomMargin = Math.max(48, H * 0.085);
        const usableH = Math.max(220, H - topMargin - bottomMargin);
        const rowGap = Math.min(16, usableH * 0.028);
        const cardH = Math.min(82, Math.max(38, (usableH - rowGap * (count - 1)) / count));
        const totalBlockH = cardH * count + rowGap * (count - 1);
        const startY = topMargin + (usableH - totalBlockH) / 2;

        const sidePad = Math.max(14, W * 0.035);
        const elemW = Math.min(225, Math.max(115, W * 0.22));
        const symW = Math.min(130, Math.max(76, W * 0.13));
        const propW = Math.min(270, Math.max(135, W * 0.27));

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
        const minY = Math.max(58, H * 0.13);
        const maxY = Math.min(H - 62, H * 0.87);
        const radius = Math.max(14, Math.min(21, W * 0.017));

        const speedBoost = levelNum === 3 ? 1.25 : 1.0;

        // Blocker 1: Lane 1 Vertical Patrol
        state.blockers.push({
            x: lane1X,
            y: minY + 20,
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

        // Blocker 2: Lane 2 Vertical Patrol
        state.blockers.push({
            x: lane2X,
            y: maxY - 20,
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

        // Blocker 3: Center Magnetic Disruptor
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

        // Level 3 Exclusive: Diagonal Sweeping Gamma Surge Blocker
        if (levelNum === 3) {
            state.blockers.push({
                x: (lane1X + lane2X) * 0.5,
                y: minY + 35,
                vx: 135,
                vy: 155,
                minX: lane1X - 18,
                maxX: lane2X + 18,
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
    // 7. HUD & OUTCOME MODAL UPDATES
    // =========================================================================
    function getMultiplier() {
        return Math.min(3.5, 1.0 + state.combo * 0.25);
    }

    function updateHUD() {
        const total = state.elementNodes.length;
        const completed = state.elementNodes.filter((n) => n.completed).length;

        hudMatches.textContent = `${completed} / ${total}`;
        hudScore.textContent = state.score.toLocaleString();
        hudCombo.textContent = `${getMultiplier().toFixed(1)}x`;

        if (state.level === 1) {
            hudLevelBadge.textContent = 'Level 1: Training';
            hudLevelBadge.className =
                'px-2 py-0.5 text-[11px] font-mono-tech font-bold uppercase rounded-md bg-cyan-500/15 text-cyan-300 border border-cyan-500/30';
            hudTimer.textContent = 'UNTIMED';
            hudTimerBox.classList.remove('timer-critical');
        } else if (state.level === 2) {
            hudLevelBadge.textContent = 'Level 2: Reactor';
            hudLevelBadge.className =
                'px-2 py-0.5 text-[11px] font-mono-tech font-bold uppercase rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40';
            const sec = Math.max(0, state.timer);
            hudTimer.textContent = `${sec.toFixed(1)}s`;
            hudTimerBox.classList.toggle('timer-critical', sec <= 10.0 && state.phase === 'PLAYING');
        } else {
            hudLevelBadge.textContent = 'Level 3: Overdrive';
            hudLevelBadge.className =
                'px-2 py-0.5 text-[11px] font-mono-tech font-bold uppercase rounded-md bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40';
            const sec = Math.max(0, state.timer);
            hudTimer.textContent = `${sec.toFixed(1)}s`;
            hudTimerBox.classList.toggle('timer-critical', sec <= 10.0 && state.phase === 'PLAYING');
        }
    }

    function showOutcomeModal(type) {
        state.phase = type;
        state.draggingFrom = null;
        codexDrawer.classList.add('hidden');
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

        if (type === 'LEVEL_COMPLETE') {
            sound.playVictory();
            recordHighScoreIfNeeded();
            const nextLvl = state.level + 1;

            outcomeBadge.textContent = `Level 0${state.level} Cleared`;
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono-tech font-bold uppercase tracking-wider mb-3';
            outcomeTitle.textContent =
                state.level === 1 ? 'Training Lab Mastered!' : 'Accelerated Reactor Cleared!';
            outcomeDesc.textContent =
                state.level === 1
                    ? `Well done, ${state.user.name}! Ready for Level 2: Accelerated Reactor (45s + Patrolling Ions)?`
                    : `Impressive work, ${state.user.name}! Ready for the final stage: Level 3 Fusion Overdrive (6 Elements + Gamma Surge)?`;

            const nextBtn = document.createElement('button');
            nextBtn.className =
                'w-full sm:w-auto px-6 py-3 rounded-xl btn-primary font-bold text-slate-950 text-sm cursor-pointer';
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
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-mono-tech font-bold uppercase tracking-wider mb-3';
            outcomeTitle.textContent = 'Fusion Overdrive Mastered!';
            outcomeDesc.textContent = `Outstanding chemistry mastery, ${state.user.name}! Final Time Bonus: +${timeBonus} pts.`;

            const replayBtn = document.createElement('button');
            replayBtn.className =
                'w-full sm:w-auto px-6 py-3 rounded-xl btn-primary font-bold text-slate-950 text-sm cursor-pointer';
            replayBtn.textContent = 'Play 3-Level Campaign Again';
            replayBtn.onclick = () => initLevel(1);
            outcomeActions.appendChild(replayBtn);
        } else if (type === 'GAME_OVER') {
            sound.playError();
            recordHighScoreIfNeeded();
            outcomeBadge.textContent = 'Containment Timeout';
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-mono-tech font-bold uppercase tracking-wider mb-3';
            outcomeTitle.textContent = `Level 0${state.level} Timed Out!`;
            const completed = state.elementNodes.filter((n) => n.completed).length;
            outcomeDesc.textContent = `${state.user.name} synthesized ${completed} of ${state.elementNodes.length} elements before time ran out.`;

            const retryBtn = document.createElement('button');
            retryBtn.className =
                'w-full sm:w-auto px-6 py-3 rounded-xl btn-primary font-bold text-slate-950 text-sm cursor-pointer';
            retryBtn.textContent = `Retry Level ${state.level}`;
            retryBtn.onclick = () => initLevel(state.level);

            const menuBtn = document.createElement('button');
            menuBtn.className =
                'w-full sm:w-auto px-5 py-3 rounded-xl btn-secondary font-semibold text-slate-200 text-sm cursor-pointer';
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
    // 8. INPUT HANDLING (Mouse & Touch Drag / Click-to-Link)
    // =========================================================================
    function getCanvasCoords(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function handlePointerDown(clientX, clientY) {
        if (state.phase !== 'PLAYING') return;
        if (state.stunTimer > 0) return;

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

        if (state.draggingFrom) {
            evaluateTargetDrop(pos.x, pos.y);
        }
    }

    function handlePointerMove(clientX, clientY) {
        const pos = getCanvasCoords(clientX, clientY);
        state.pointer.x = pos.x;
        state.pointer.y = pos.y;

        state.hoveredElement = null;
        for (const elNode of state.elementNodes) {
            if (pointInRect(pos.x, pos.y, elNode, 4)) {
                state.hoveredElement = elNode;
                if (!state.draggingFrom) {
                    state.inspectedElement = elNode;
                }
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

        if (pointInRect(pos.x, pos.y, state.draggingFrom, 4)) {
            return;
        }

        evaluateTargetDrop(pos.x, pos.y);
    }

    function evaluateTargetDrop(px, py) {
        const source = state.draggingFrom;
        if (!source) return;

        // 1. Check Symbol Nodes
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
                    spawnParticles(cx, cy, source.accent, 20);
                    spawnShockwave(cx, cy, '#fbbf24', 75);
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

        // 2. Check Property Nodes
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
                    spawnParticles(cx, cy, source.accent, 20);
                    spawnShockwave(cx, cy, '#34d399', 85);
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
            spawnParticles(cx, cy, '#34d399', 32, 1.25);
            spawnShockwave(cx, cy, '#38bdf8', 110);
            spawnFloatingText(cx, elNode.y - 8, `SYNTHESIZED! +${bonus}`, '#38bdf8');
            state.statusBanner = `FACT: ${elNode.fact}`;

            const allDone = state.elementNodes.every((n) => n.completed);
            if (allDone) {
                setTimeout(() => {
                    if (state.level < 3) {
                        showOutcomeModal('LEVEL_COMPLETE');
                    } else {
                        showOutcomeModal('VICTORY');
                    }
                }, 550);
            }
        } else {
            sound.playPartialMatch();
            const needed = !elNode.symbolMatched ? 'Symbol' : 'Property';
            state.statusBanner = `Partial bond formed for ${elNode.name}! Now connect its ${needed}.`;
        }
    }

    function triggerMismatch(x, y, message) {
        state.combo = 0;
        state.shakeTimer = 0.25;
        sound.playError();
        spawnParticles(x, y, '#fb7185', 16, 0.9);
        spawnShockwave(x, y, '#fb7185', 65);
        spawnFloatingText(x, y - 10, 'BOND REJECTED', '#fb7185');
        state.statusBanner = message;
    }

    function triggerBlockerCollision(x, y, label) {
        state.draggingFrom = null;
        state.pointer.active = false;
        state.stunTimer = 0.55;
        state.shakeTimer = 0.34;
        state.combo = 0;
        state.attempts++;
        sound.playZap();
        spawnParticles(x, y, '#f43f5e', 28, 1.3);
        spawnShockwave(x, y, '#f43f5e', 115);
        spawnFloatingText(x, y - 12, `${label} DISRUPTION!`, '#f43f5e');
        state.statusBanner = `${label} hazard snapped your plasma beam! Time your drag between patrols.`;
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
            if (e.touches.length > 0) {
                handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
            }
        },
        { passive: true }
    );
    window.addEventListener('touchend', (e) => {
        if (e.changedTouches.length > 0) {
            handlePointerUp(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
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
        codexDrawer.classList.toggle('hidden');
    });

    btnCloseCodex.addEventListener('click', () => {
        codexDrawer.classList.add('hidden');
    });

    // =========================================================================
    // 9. SIMULATION UPDATE LOOP
    // =========================================================================
    function update(dt) {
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
    // 10. 2D CANVAS RENDERER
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

        // Subtle laboratory grid
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.045)';
        ctx.lineWidth = 1;
        const step = 46;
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

        // Ambient drifting hexagonal benzene rings
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
        ctx.lineWidth = 1.2;
        for (const m of state.ambientMolecules) {
            drawHexagon(m.x, m.y, m.size, m.angle);
            ctx.stroke();
        }
        ctx.restore();

        // Live Bohr Atom Electron Shell Visualizer in Center-Background
        const activeEl = state.draggingFrom || state.hoveredElement || state.inspectedElement;
        if (activeEl && W >= 540) {
            const atomX = W * 0.45;
            const atomY = H * 0.5;
            const baseR = Math.min(W, H) * 0.075;
            const shellSpacing = activeEl.shells.length > 4 ? 15 : 22;

            ctx.save();
            ctx.globalAlpha = state.draggingFrom ? 0.34 : 0.2;

            const nGrad = ctx.createRadialGradient(atomX, atomY, 2, atomX, atomY, 22);
            nGrad.addColorStop(0, activeEl.accent);
            nGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = nGrad;
            ctx.beginPath();
            ctx.arc(atomX, atomY, 22, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.arc(atomX, atomY, 10, 0, Math.PI * 2);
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
                    ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
                    ctx.fillStyle = '#ffffff';
                    ctx.fill();
                }
            });

            const outerR = baseR + (activeEl.shells.length - 1) * shellSpacing;
            ctx.font = '700 11px "JetBrains Mono", monospace';
            ctx.fillStyle = activeEl.accent;
            ctx.textAlign = 'center';
            ctx.fillText(
                `BOHR MODEL: ${activeEl.name.toUpperCase()} (${activeEl.shells.join('-')} e⁻) • ${activeEl.atomicMass}`,
                atomX,
                atomY + outerR + 20
            );
            ctx.restore();
        }

        // Column Headers
        if (state.elementNodes.length > 0) {
            const headerY = Math.max(22, state.elementNodes[0].y - 14);
            ctx.font = '700 11px "JetBrains Mono", monospace';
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
            ctx.setLineDash([9, 6]);
            ctx.lineDashOffset = -performance.now() * 0.05;
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = isDashed ? 3.6 : 4.2;
        ctx.shadowColor = color;
        ctx.shadowBlur = 14;
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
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
                if (sym) {
                    drawEnergyBeam(sx, sy, sym.x, sym.y + sym.h * 0.5, elNode.accent, false);
                }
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
            ctx.arc(state.pointer.x, state.pointer.y, 7.5, 0, Math.PI * 2);
            ctx.fillStyle = src.accent;
            ctx.shadowColor = src.accent;
            ctx.shadowBlur = 16;
            ctx.fill();
            ctx.restore();
        }
    }

    function renderNodes() {
        const compact = state.width < 680 || state.height < 560 || state.elementNodes.length >= 6;

        // --- Column 1: Element Cards ---
        for (const node of state.elementNodes) {
            const isSelected = state.draggingFrom && state.draggingFrom.id === node.id;
            const isHovered = state.hoveredElement && state.hoveredElement.id === node.id;

            ctx.save();
            if (node.pulse > 0) {
                ctx.shadowColor = '#34d399';
                ctx.shadowBlur = 24 * node.pulse;
            } else if (isSelected || isHovered) {
                ctx.shadowColor = node.accent;
                ctx.shadowBlur = 18;
            }

            drawRoundedRect(node.x, node.y, node.w, node.h, 11);
            ctx.fillStyle = node.completed
                ? 'rgba(6, 78, 59, 0.58)'
                : isSelected || isHovered
                    ? 'rgba(30, 41, 59, 0.98)'
                    : 'rgba(13, 21, 38, 0.92)';
            ctx.fill();

            ctx.lineWidth = node.completed || isSelected ? 2.2 : 1.3;
            ctx.strokeStyle = node.completed
                ? '#34d399'
                : isSelected || isHovered
                    ? node.accent
                    : 'rgba(148, 163, 184, 0.28)';
            ctx.stroke();
            ctx.restore();

            // Left accent bar
            ctx.save();
            drawRoundedRect(node.x + 4, node.y + 5, 4, node.h - 10, 2);
            ctx.fillStyle = node.completed ? '#34d399' : node.accent;
            ctx.fill();
            ctx.restore();

            // Atomic number & mass
            ctx.font = `700 ${compact ? 9.5 : 11}px "JetBrains Mono", monospace`;
            ctx.fillStyle = node.accent;
            ctx.textAlign = 'left';
            ctx.fillText(
                compact ? `#${node.atomicNumber}` : `#${node.atomicNumber} • ${node.atomicMass}`,
                node.x + 14,
                node.y + (compact ? 15 : 20)
            );

            // Element Name
            ctx.font = `800 ${compact ? 13 : 15.5}px "Inter", sans-serif`;
            ctx.fillStyle = '#f8fafc';
            ctx.fillText(node.name, node.x + 14, node.y + (compact ? 32 : 41));

            if (!compact && node.h >= 64) {
                ctx.font = '500 10.5px "Inter", sans-serif';
                ctx.fillStyle = '#94a3b8';
                ctx.fillText(node.category, node.x + 14, node.y + 58);
            }

            // Bond status indicator dots
            const dotY = node.y + node.h - (compact ? 9 : 12);
            ctx.beginPath();
            ctx.arc(node.x + node.w - 26, dotY, 3.8, 0, Math.PI * 2);
            ctx.fillStyle = node.symbolMatched ? '#fbbf24' : 'rgba(148,163,184,0.25)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(node.x + node.w - 15, dotY, 3.8, 0, Math.PI * 2);
            ctx.fillStyle = node.propertyMatched ? '#34d399' : 'rgba(148,163,184,0.25)';
            ctx.fill();

            // Output Port
            ctx.beginPath();
            ctx.arc(node.x + node.w, node.y + node.h * 0.5, 5.2, 0, Math.PI * 2);
            ctx.fillStyle = node.completed ? '#34d399' : node.accent;
            ctx.fill();
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        // --- Column 2: Symbol Nodes ---
        for (const sym of state.symbolNodes) {
            ctx.save();
            drawRoundedRect(sym.x, sym.y, sym.w, sym.h, 11);
            ctx.fillStyle = sym.matched ? 'rgba(120, 53, 15, 0.48)' : 'rgba(13, 21, 38, 0.92)';
            ctx.fill();
            ctx.lineWidth = sym.matched ? 2.2 : 1.3;
            ctx.strokeStyle = sym.matched ? '#fbbf24' : 'rgba(251, 191, 36, 0.35)';
            ctx.stroke();
            ctx.restore();

            ctx.font = `800 ${compact ? 17 : 23}px "JetBrains Mono", monospace`;
            ctx.fillStyle = sym.matched ? '#fde68a' : '#fbbf24';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sym.symbol, sym.x + sym.w * 0.5, sym.y + sym.h * 0.5);
            ctx.textBaseline = 'alphabetic';

            ctx.beginPath();
            ctx.arc(sym.x, sym.y + sym.h * 0.5, 4.8, 0, Math.PI * 2);
            ctx.fillStyle = sym.matched ? '#fbbf24' : '#64748b';
            ctx.fill();
        }

        // --- Column 3: Property Nodes ---
        for (const prop of state.propertyNodes) {
            ctx.save();
            drawRoundedRect(prop.x, prop.y, prop.w, prop.h, 11);
            ctx.fillStyle = prop.matched ? 'rgba(6, 78, 59, 0.54)' : 'rgba(13, 21, 38, 0.92)';
            ctx.fill();
            ctx.lineWidth = prop.matched ? 2.2 : 1.3;
            ctx.strokeStyle = prop.matched ? '#34d399' : 'rgba(52, 211, 153, 0.32)';
            ctx.stroke();
            ctx.restore();

            ctx.textAlign = 'left';
            ctx.font = `700 ${compact ? 10.5 : 12.5}px "Inter", sans-serif`;
            ctx.fillStyle = prop.matched ? '#a7f3d0' : '#f1f5f9';
            ctx.fillText(
                prop.propertyTitle,
                prop.x + 13,
                prop.y + (compact ? prop.h * 0.45 : prop.h * 0.43),
                prop.w - 22
            );

            ctx.font = `500 ${compact ? 9 : 10.5}px "JetBrains Mono", monospace`;
            ctx.fillStyle = prop.matched ? '#6ee7b7' : '#94a3b8';
            ctx.fillText(
                prop.propertySub,
                prop.x + 13,
                prop.y + (compact ? prop.h * 0.78 : prop.h * 0.74),
                prop.w - 22
            );

            ctx.beginPath();
            ctx.arc(prop.x, prop.y + prop.h * 0.5, 4.8, 0, Math.PI * 2);
            ctx.fillStyle = prop.matched ? '#34d399' : '#64748b';
            ctx.fill();
        }
    }

    function renderBlockers() {
        for (const b of state.blockers) {
            ctx.save();
            ctx.translate(b.x, b.y);

            const baseColor = b.color || '#f43f5e';
            const grad = ctx.createRadialGradient(0, 0, b.radius * 0.2, 0, 0, b.radius * 1.75);
            grad.addColorStop(0, baseColor + '88');
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, b.radius * 1.75, 0, Math.PI * 2);
            ctx.fill();

            ctx.save();
            ctx.rotate(b.angle);
            ctx.strokeStyle = baseColor;
            ctx.lineWidth = 2.2;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, b.radius + 3.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            ctx.beginPath();
            ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
            ctx.fillStyle = b.label === 'γ-RAY' ? '#581c87' : '#881337';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#fda4af';
            ctx.stroke();

            ctx.font = '800 8.5px "JetBrains Mono", monospace';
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
            ctx.lineWidth = 2.5;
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
            ctx.font = '800 12px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = ft.color;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
            ctx.shadowBlur = 6;
            ctx.fillText(ft.text, ft.x, ft.y);
            ctx.restore();
        }

        // Bottom Chemistry Lab Status / Fact Bar
        const W = state.width;
        const H = state.height;
        const barH = 34;
        const barY = H - barH - 10;
        const barX = Math.max(14, W * 0.035);
        const barW = W - barX * 2;

        ctx.save();
        drawRoundedRect(barX, barY, barW, barH, 9);
        ctx.fillStyle =
            state.stunTimer > 0 ? 'rgba(136, 19, 55, 0.88)' : 'rgba(11, 19, 36, 0.92)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle =
            state.stunTimer > 0 ? 'rgba(251, 113, 133, 0.65)' : 'rgba(56, 189, 248, 0.28)';
        ctx.stroke();

        ctx.font = `${W < 640 ? 11 : 12.5}px "Inter", sans-serif`;
        ctx.fillStyle = state.stunTimer > 0 ? '#fecdd3' : '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(state.statusBanner, W * 0.5, barY + barH * 0.5, barW - 24);
        ctx.restore();
    }

    function render() {
        ctx.save();
        if (state.shakeTimer > 0) {
            const mag = state.shakeTimer * 18;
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
    // 11. RESIZE & MAIN ANIMATION LOOP
    // =========================================================================
    function resizeCanvas() {
        const rect = wrapper.getBoundingClientRect();
        state.width = Math.max(320, rect.width);
        state.height = Math.max(320, rect.height);
        state.dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(state.width * state.dpr);
        canvas.height = Math.floor(state.height * state.dpr);
        ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

        computeLayout();
    }

    let lastTimestamp = 0;
    function gameLoop(timestamp) {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
        lastTimestamp = timestamp;

        update(dt);
        render();

        requestAnimationFrame(gameLoop);
    }

    window.addEventListener('resize', resizeCanvas);

    window.onload = function () {
        resizeCanvas();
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
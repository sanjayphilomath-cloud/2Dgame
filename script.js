/**
- G0391: Chemistry Match
- Complete 2D HTML5 Canvas / JS Educational Game
- Features:
- - Single-screen responsive 2D Canvas with DPR scaling
- - Interactive drag-and-drop & click-to-link plasma tether mechanic
- - Sprite collision detection against patrolling Contaminant Ion blockers in Level 2
- - Synthesized Web Audio API sound effects (no external audio assets)
- - Two distinct levels: Level 1 (Training Lab, untimed) & Level 2 (Accelerated Reactor, timed + moving blockers)
     */

(function () {
    'use strict';

    // =========================================================================
    // 1. CHEMISTRY ELEMENT DATABASE
    // =========================================================================
    const ELEMENT_POOLS = {
        level1: [
            {
                id: 'H',
                atomicNumber: 1,
                symbol: 'H',
                name: 'Hydrogen',
                category: 'Reactive Nonmetal',
                accent: '#38bdf8',
                propertyTitle: 'Lightest Gas',
                propertySub: 'Atomic #1 • Stars & Fuel',
                fact: 'Hydrogen (H, #1) makes up roughly 75% of all normal matter in the universe.'
            },
            {
                id: 'O',
                atomicNumber: 8,
                symbol: 'O',
                name: 'Oxygen',
                category: 'Reactive Nonmetal',
                accent: '#34d399',
                propertyTitle: 'Supports Combustion',
                propertySub: 'Atomic #8 • 21% of Air',
                fact: 'Oxygen (O, #8) is essential for cellular respiration and fuels combustion.'
            },
            {
                id: 'C',
                atomicNumber: 6,
                symbol: 'C',
                name: 'Carbon',
                category: 'Polyatomic Nonmetal',
                accent: '#a78bfa',
                propertyTitle: 'Organic Backbone',
                propertySub: 'Atomic #6 • Forms 4 Bonds',
                fact: 'Carbon (C, #6) forms diamonds, graphite, and the molecular backbone of all known life.'
            },
            {
                id: 'Au',
                atomicNumber: 79,
                symbol: 'Au',
                name: 'Gold',
                category: 'Transition Metal',
                accent: '#fbbf24',
                propertyTitle: 'Tarnish-Free Noble Metal',
                propertySub: 'Atomic #79 • High Conductivity',
                fact: 'Gold (Au, #79) resists corrosion and conducts electricity reliably in microchips.'
            }
        ],
        level2: [
            {
                id: 'Na',
                atomicNumber: 11,
                symbol: 'Na',
                name: 'Sodium',
                category: 'Alkali Metal',
                accent: '#fb7185',
                propertyTitle: 'Reacts Violently in Water',
                propertySub: 'Atomic #11 • Soft Alkali Metal',
                fact: 'Sodium (Na, #11) reacts vigorously with water to release hydrogen gas and heat.'
            },
            {
                id: 'Ne',
                atomicNumber: 10,
                symbol: 'Ne',
                name: 'Neon',
                category: 'Noble Gas',
                accent: '#f472b6',
                propertyTitle: 'Inert Glow-Discharge Gas',
                propertySub: 'Atomic #10 • Full Valence Shell',
                fact: 'Neon (Ne, #10) is chemically inert and emits a bright reddish-orange glow in plasma tubes.'
            },
            {
                id: 'Fe',
                atomicNumber: 26,
                symbol: 'Fe',
                name: 'Iron',
                category: 'Transition Metal',
                accent: '#fb923c',
                propertyTitle: 'Ferromagnetic Core Metal',
                propertySub: 'Atomic #26 • Steel & Hemoglobin',
                fact: 'Iron (Fe, #26) is strongly magnetic and carries oxygen inside human red blood cells.'
            },
            {
                id: 'Cl',
                atomicNumber: 17,
                symbol: 'Cl',
                name: 'Chlorine',
                category: 'Halogen',
                accent: '#a3e635',
                propertyTitle: 'Yellow-Green Disinfectant',
                propertySub: 'Atomic #17 • Reactive Halogen',
                fact: 'Chlorine (Cl, #17) purifies drinking water and bonds with sodium to form table salt (NaCl).'
            },
            {
                id: 'He',
                atomicNumber: 2,
                symbol: 'He',
                name: 'Helium',
                category: 'Noble Gas',
                accent: '#22d3ee',
                propertyTitle: 'Lowest Boiling Point',
                propertySub: 'Atomic #2 • Lighter Than Air',
                fact: 'Helium (He, #2) remains liquid near absolute zero and cools MRI superconducting magnets.'
            }
        ]
    };

    // =========================================================================
    // 2. WEB AUDIO SYNTHESIZER (Zero External Dependencies)
    // =========================================================================
    class SoundEngine {
        constructor() {
            this.ctx = null;
            this.muted = false;
        }

        ensureContext() {
            if (!this.ctx) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (AudioCtx) {
                    this.ctx = new AudioCtx();
                }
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
                if (slideTo) {
                    osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
                }

                gain.gain.setValueAtTime(gainVal, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + duration);
            } catch (e) {
                // Ignore audio errors on restricted contexts
            }
        }

        playPickup() {
            this.playTone(440, 'triangle', 0.1, 0.1, 620);
        }

        playPartialMatch() {
            this.playTone(523.25, 'sine', 0.14, 0.13, 659.25);
        }

        playFullMatch() {
            this.playTone(523.25, 'triangle', 0.15, 0.14);
            setTimeout(() => this.playTone(659.25, 'triangle', 0.15, 0.14), 70);
            setTimeout(() => this.playTone(783.99, 'sine', 0.26, 0.16), 140);
        }

        playError() {
            this.playTone(190, 'sawtooth', 0.22, 0.12, 115);
        }

        playZap() {
            this.playTone(320, 'square', 0.18, 0.13, 95);
            setTimeout(() => this.playTone(150, 'sawtooth', 0.16, 0.11, 75), 60);
        }

        playVictory() {
            const notes = [523.25, 659.25, 783.99, 1046.5];
            notes.forEach((n, idx) => {
                setTimeout(() => this.playTone(n, 'triangle', 0.25, 0.14), idx * 95);
            });
        }
    }

    // =========================================================================
    // 3. GAME STATE & CONFIGURATION
    // =========================================================================
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const wrapper = document.getElementById('canvas-wrapper');
    const sound = new SoundEngine();

    // HUD DOM References
    const hudLevelBadge = document.getElementById('hud-level-badge');
    const hudSubtitle = document.getElementById('hud-subtitle');
    const hudMatches = document.getElementById('hud-matches');
    const hudScore = document.getElementById('hud-score');
    const hudTimer = document.getElementById('hud-timer');
    const hudTimerBox = document.getElementById('hud-timer-box');
    const btnAudio = document.getElementById('btn-audio');
    const iconSoundOn = document.getElementById('icon-sound-on');
    const iconSoundOff = document.getElementById('icon-sound-off');
    const btnRestart = document.getElementById('btn-restart');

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

    const LEVEL_2_DURATION = 45.0; // Seconds for Level 2

    const state = {
        phase: 'MENU', // 'MENU' | 'PLAYING' | 'LEVEL_COMPLETE' | 'GAME_OVER' | 'VICTORY'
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

        // Interactive entities
        elementNodes: [],
        symbolNodes: [],
        propertyNodes: [],
        blockers: [],
        particles: [],
        floatingTexts: [],

        // Dragging / Linking state
        draggingFrom: null, // ElementNode reference
        pointer: { x: 0, y: 0, active: false },
        stunTimer: 0,
        shakeTimer: 0,
        statusBanner: 'Drag a plasma tether from any Element node to its matching Symbol and Property!'
    };

    // =========================================================================
    // 4. UTILITY FUNCTIONS
    // =========================================================================
    function shuffleArray(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    /**
- Line-segment to Circle collision detection for plasma tether vs moving blocker
     */
    function segmentCircleIntersect(x1, y1, x2, y2, cx, cy, r) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lenSq = dx * dx + dy * dy;
        if (lenSq === 0) {
            return Math.hypot(cx - x1, cy - y1) <= r;
        }
        let t = ((cx - x1) * dx + (cy - y1) * dy) / lenSq;
        t = Math.max(0, Math.min(1, t));
        const closestX = x1 + t * dx;
        const closestY = y1 + t * dy;
        const dist = Math.hypot(cx - closestX, cy - closestY);
        return dist <= r;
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

    function spawnFloatingText(x, y, text, color = '#34d399') {
        state.floatingTexts.push({
            x,
            y,
            text,
            color,
            alpha: 1,
            vy: -42,
            life: 1.15
        });
    }

    // =========================================================================
    // 5. LEVEL SETUP & RESPONSIVE NODE LAYOUT
    // =========================================================================
    function initLevel(levelNum) {
        state.level = levelNum;
        state.phase = 'PLAYING';
        state.draggingFrom = null;
        state.stunTimer = 0;
        state.shakeTimer = 0;
        state.particles = [];
        state.floatingTexts = [];
        state.combo = 0;

        if (levelNum === 1) {
            state.score = 0;
            state.attempts = 0;
            state.correctLinks = 0;
            state.elapsed = 0;
            state.timer = 0;
            state.statusBanner = 'TRAINING LAB: Link each Element (left) to its Symbol (center) & Property (right).';
        } else {
            state.attempts = 0;
            state.correctLinks = 0;
            state.timer = LEVEL_2_DURATION;
            state.statusBanner = 'ALERT: Avoid patrolling Contaminant Ions! Colliding snaps your tether.';
        }

        const rawItems = levelNum === 1 ? ELEMENT_POOLS.level1 : ELEMENT_POOLS.level2;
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

        computeLayout();
        setupBlockers(levelNum);
        updateHUD();

        modalStart.classList.add('hidden');
        modalOutcome.classList.add('hidden');
    }

    /**
- Computes responsive coordinates for all 3 columns so they fit cleanly on any viewport
     */
    function computeLayout() {
        const W = state.width;
        const H = state.height;
        const count = state.elementNodes.length;
        if (count === 0) return;

        const topMargin = Math.max(46, H * 0.085);
        const bottomMargin = Math.max(48, H * 0.09);
        const usableH = Math.max(220, H - topMargin - bottomMargin);
        const rowGap = Math.min(18, usableH * 0.035);
        const cardH = Math.min(86, Math.max(46, (usableH - rowGap * (count - 1)) / count));
        const totalBlockH = cardH * count + rowGap * (count - 1);
        const startY = topMargin + (usableH - totalBlockH) / 2;

        // Horizontal column sizing
        const sidePad = Math.max(14, W * 0.035);
        const elemW = Math.min(220, Math.max(115, W * 0.22));
        const symW = Math.min(130, Math.max(76, W * 0.13));
        const propW = Math.min(265, Math.max(135, W * 0.27));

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

        // Update blocker patrol bounds if resizing mid-game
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
        const minY = Math.max(60, H * 0.14);
        const maxY = Math.min(H - 65, H * 0.86);
        const radius = Math.max(15, Math.min(22, W * 0.018));

        // Blocker 1: Patrols between Element column and Symbol column
        state.blockers.push({
            x: lane1X,
            y: minY + 20,
            vy: 145,
            minY,
            maxY,
            radius,
            angle: 0,
            label: 'ION-'
        });

        // Blocker 2: Patrols between Symbol column and Property column (opposite direction)
        state.blockers.push({
            x: lane2X,
            y: maxY - 20,
            vy: -165,
            minY,
            maxY,
            radius,
            angle: 1.5,
            label: 'ION+'
        });

        // Blocker 3: Fast central magnetic disruptor on wider viewports
        if (W >= 680) {
            state.blockers.push({
                x: (lane1X + lane2X) * 0.5,
                y: (minY + maxY) * 0.5,
                vy: 195,
                minY,
                maxY,
                radius: radius * 0.9,
                angle: 0.7,
                label: 'MAG'
            });
        }
    }

    // =========================================================================
    // 6. HUD & OUTCOME MODAL UPDATES
    // =========================================================================
    function updateHUD() {
        const total = state.elementNodes.length;
        const completed = state.elementNodes.filter((n) => n.completed).length;

        hudMatches.textContent = `${completed} / ${total}`;
        hudScore.textContent = state.score.toLocaleString();

        if (state.level === 1) {
            hudLevelBadge.textContent = 'Level 1: Training';
            hudLevelBadge.className =
                'px-2 py-0.5 text-[11px] font-mono-tech font-bold uppercase rounded-md bg-cyan-500/15 text-cyan-300 border border-cyan-500/30';
            hudSubtitle.textContent = 'Untimed Training • Match every Element with its Symbol & Property';
            hudTimer.textContent = 'UNTIMED';
            hudTimerBox.classList.remove('timer-critical');
        } else {
            hudLevelBadge.textContent = 'Level 2: Reactor';
            hudLevelBadge.className =
                'px-2 py-0.5 text-[11px] font-mono-tech font-bold uppercase rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40';
            hudSubtitle.textContent = 'Timed Reactor • Dodge moving Contaminant Ions while bonding!';
            const sec = Math.max(0, state.timer);
            hudTimer.textContent = `${sec.toFixed(1)}s`;
            if (sec <= 10.0 && state.phase === 'PLAYING') {
                hudTimerBox.classList.add('timer-critical');
            } else {
                hudTimerBox.classList.remove('timer-critical');
            }
        }
    }

    function showOutcomeModal(type) {
        state.phase = type;
        state.draggingFrom = null;
        modalOutcome.classList.remove('hidden');

        const accuracy =
            state.attempts > 0 ? Math.round((state.correctLinks / state.attempts) * 100) : 100;
        let rank = 'B';
        if (accuracy >= 95 && state.score >= 800) rank = 'S+';
        else if (accuracy >= 85) rank = 'A';
        else if (accuracy >= 70) rank = 'B';
        else rank = 'C';

        outcomeScore.textContent = state.score.toLocaleString();
        outcomeAccuracy.textContent = `${accuracy}%`;
        outcomeRank.textContent = rank;
        outcomeActions.innerHTML = '';

        if (type === 'LEVEL_COMPLETE') {
            sound.playVictory();
            outcomeBadge.textContent = 'Level 01 Cleared';
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono-tech font-bold uppercase tracking-wider mb-3';
            outcomeTitle.textContent = 'Training Lab Mastered!';
            outcomeDesc.textContent =
                'Great work! Ready for the Accelerated Reactor with a 45-second timer and moving contaminant blockers?';

            const nextBtn = document.createElement('button');
            nextBtn.className =
                'w-full sm:w-auto px-6 py-3 rounded-xl btn-primary font-bold text-slate-950 text-sm cursor-pointer';
            nextBtn.textContent = 'Proceed to Level 2 →';
            nextBtn.onclick = () => initLevel(2);
            outcomeActions.appendChild(nextBtn);
        } else if (type === 'VICTORY') {
            sound.playVictory();
            const timeBonus = Math.round(state.timer * 25);
            state.score += timeBonus;
            outcomeScore.textContent = state.score.toLocaleString();
            updateHUD();

            outcomeBadge.textContent = 'All Levels Complete';
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-mono-tech font-bold uppercase tracking-wider mb-3';
            outcomeTitle.textContent = 'Reactor Stabilized!';
            outcomeDesc.textContent = `Outstanding chemistry precision! Time Bonus: +${timeBonus} pts.`;

            const replayBtn = document.createElement('button');
            replayBtn.className =
                'w-full sm:w-auto px-6 py-3 rounded-xl btn-primary font-bold text-slate-950 text-sm cursor-pointer';
            replayBtn.textContent = 'Play Full Game Again';
            replayBtn.onclick = () => initLevel(1);
            outcomeActions.appendChild(replayBtn);
        } else if (type === 'GAME_OVER') {
            sound.playError();
            outcomeBadge.textContent = 'Containment Timeout';
            outcomeBadge.className =
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-mono-tech font-bold uppercase tracking-wider mb-3';
            outcomeTitle.textContent = 'Reactor Timed Out!';
            const completed = state.elementNodes.filter((n) => n.completed).length;
            outcomeDesc.textContent = `You synthesized ${completed} of ${state.elementNodes.length} elements before time ran out.`;

            const retryBtn = document.createElement('button');
            retryBtn.className =
                'w-full sm:w-auto px-6 py-3 rounded-xl btn-primary font-bold text-slate-950 text-sm cursor-pointer';
            retryBtn.textContent = 'Retry Level 2';
            retryBtn.onclick = () => initLevel(2);

            const restartAllBtn = document.createElement('button');
            restartAllBtn.className =
                'w-full sm:w-auto px-5 py-3 rounded-xl btn-secondary font-semibold text-slate-200 text-sm cursor-pointer';
            restartAllBtn.textContent = 'Back to Level 1';
            restartAllBtn.onclick = () => initLevel(1);

            outcomeActions.appendChild(retryBtn);
            outcomeActions.appendChild(restartAllBtn);
        }
    }

    // =========================================================================
    // 7. INPUT HANDLING (Mouse & Touch Drag / Click-to-Link)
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

        // Check if user pressed on an incomplete Element node
        for (const elNode of state.elementNodes) {
            if (!elNode.completed && pointInRect(pos.x, pos.y, elNode, 6)) {
                state.draggingFrom = elNode;
                sound.playPickup();
                return;
            }
        }

        // Support click-to-target if an element was already selected
        if (state.draggingFrom) {
            evaluateTargetDrop(pos.x, pos.y);
        }
    }

    function handlePointerMove(clientX, clientY) {
        const pos = getCanvasCoords(clientX, clientY);
        state.pointer.x = pos.x;
        state.pointer.y = pos.y;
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

        // If released on the same element node, keep it selected for click-to-connect accessibility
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
                    state.combo++;
                    const pts = 100 + state.combo * 15;
                    state.score += pts;
                    spawnParticles(symNode.x + symNode.w / 2, symNode.y + symNode.h / 2, source.accent, 18);
                    spawnFloatingText(symNode.x + symNode.w / 2, symNode.y, `+${pts} SYMBOL`, '#fbbf24');
                    checkElementCompletion(source);
                } else if (symNode.id === source.id && source.symbolMatched) {
                    state.statusBanner = `${source.name}'s symbol (${source.symbol}) is already bonded! Now link its Property.`;
                } else {
                    triggerMismatch(px, py, `${source.name} does not have symbol "${symNode.symbol}"!`);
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
                    state.combo++;
                    const pts = 120 + state.combo * 15;
                    state.score += pts;
                    spawnParticles(propNode.x + propNode.w / 2, propNode.y + propNode.h / 2, source.accent, 18);
                    spawnFloatingText(propNode.x + propNode.w / 2, propNode.y, `+${pts} PROPERTY`, '#34d399');
                    checkElementCompletion(source);
                } else if (propNode.id === source.id && source.propertyMatched) {
                    state.statusBanner = `${source.name}'s property is already bonded! Now link its Symbol.`;
                } else {
                    triggerMismatch(px, py, `Incorrect property match for ${source.name}!`);
                }
                state.draggingFrom = null;
                updateHUD();
                return;
            }
        }

        // Released in empty space
        state.draggingFrom = null;
    }

    function checkElementCompletion(elNode) {
        if (elNode.symbolMatched && elNode.propertyMatched && !elNode.completed) {
            elNode.completed = true;
            elNode.pulse = 1.0;
            const bonus = 150;
            state.score += bonus;
            sound.playFullMatch();
            spawnParticles(elNode.x + elNode.w / 2, elNode.y + elNode.h / 2, '#34d399', 30, 1.2);
            spawnFloatingText(elNode.x + elNode.w / 2, elNode.y - 8, `SYNTHESIZED! +${bonus}`, '#38bdf8');
            state.statusBanner = `FACT: ${elNode.fact}`;

            // Check if entire level is complete
            const allDone = state.elementNodes.every((n) => n.completed);
            if (allDone) {
                setTimeout(() => {
                    if (state.level === 1) {
                        showOutcomeModal('LEVEL_COMPLETE');
                    } else {
                        showOutcomeModal('VICTORY');
                    }
                }, 520);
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
        spawnFloatingText(x, y - 10, 'BOND REJECTED', '#fb7185');
        state.statusBanner = message;
    }

    function triggerBlockerCollision(x, y) {
        state.draggingFrom = null;
        state.pointer.active = false;
        state.stunTimer = 0.55;
        state.shakeTimer = 0.32;
        state.combo = 0;
        state.attempts++;
        sound.playZap();
        spawnParticles(x, y, '#f43f5e', 26, 1.25);
        spawnFloatingText(x, y - 12, 'TETHER DISRUPTED!', '#f43f5e');
        state.statusBanner = 'Contaminant Ion intercepted your beam! Time your drag between patrols.';
        updateHUD();
    }

    // Mouse Listeners
    canvas.addEventListener('mousedown', (e) => handlePointerDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => handlePointerMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', (e) => handlePointerUp(e.clientX, e.clientY));

    // Touch Listeners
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

    // UI Button Listeners
    document.getElementById('btn-start-l1').addEventListener('click', () => initLevel(1));
    document.getElementById('btn-start-l2').addEventListener('click', () => initLevel(2));

    btnRestart.addEventListener('click', () => {
        initLevel(state.phase === 'MENU' ? 1 : state.level);
    });

    btnAudio.addEventListener('click', () => {
        const muted = sound.toggleMute();
        iconSoundOn.classList.toggle('hidden', muted);
        iconSoundOff.classList.toggle('hidden', !muted);
    });

    // =========================================================================
    // 8. SIMULATION UPDATE LOOP
    // =========================================================================
    function update(dt) {
        if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
        if (state.stunTimer > 0) state.stunTimer = Math.max(0, state.stunTimer - dt);

        // Update particles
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

        // Update floating texts
        for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
            const ft = state.floatingTexts[i];
            ft.y += ft.vy * dt;
            ft.life -= dt;
            ft.alpha = Math.min(1, ft.life * 1.4);
            if (ft.life <= 0) state.floatingTexts.splice(i, 1);
        }

        // Update node completion pulse
        for (const el of state.elementNodes) {
            if (el.pulse > 0) el.pulse = Math.max(0, el.pulse - dt * 1.8);
        }

        if (state.phase !== 'PLAYING') return;

        // Timer updates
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

        // Update moving contaminant blockers in Level 2
        for (const b of state.blockers) {
            b.y += b.vy * dt;
            b.angle += 2.8 * dt;
            if (b.y - b.radius < b.minY) {
                b.y = b.minY + b.radius;
                b.vy = Math.abs(b.vy);
            } else if (b.y + b.radius > b.maxY) {
                b.y = b.maxY - b.radius;
                b.vy = -Math.abs(b.vy);
            }

            // Sprite collision check against active dragged tether beam
            if (state.draggingFrom) {
                const startX = state.draggingFrom.x + state.draggingFrom.w;
                const startY = state.draggingFrom.y + state.draggingFrom.h * 0.5;
                const endX = state.pointer.x;
                const endY = state.pointer.y;

                if (segmentCircleIntersect(startX, startY, endX, endY, b.x, b.y, b.radius + 3)) {
                    triggerBlockerCollision(b.x, b.y);
                    break;
                }
            }
        }
    }

    // =========================================================================
    // 9. 2D CANVAS RENDERER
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

    function renderBackground() {
        const W = state.width;
        const H = state.height;

        ctx.clearRect(0, 0, W, H);

        // Subtle laboratory coordinate grid
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.055)';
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

        // Column Headers
        if (state.elementNodes.length > 0) {
            const headerY = Math.max(24, state.elementNodes[0].y - 16);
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
            ctx.setLineDash([8, 6]);
            ctx.lineDashOffset = -performance.now() * 0.04;
        }

        // Outer glow
        ctx.strokeStyle = color;
        ctx.lineWidth = isDashed ? 3.5 : 4;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.stroke();

        // Inner bright core
        ctx.setLineDash([]);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.globalAlpha = 0.75;
        ctx.stroke();
        ctx.restore();
    }

    function renderConnections() {
        // 1. Established bonds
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
                    // Route property tether cleanly from right edge of element (or symbol if linked)
                    const sym = state.symbolNodes.find((s) => s.id === elNode.id);
                    const startX = elNode.symbolMatched && sym ? sym.x + sym.w : sx;
                    const startY = elNode.symbolMatched && sym ? sym.y + sym.h * 0.5 : sy;
                    drawEnergyBeam(startX, startY, prop.x, prop.y + prop.h * 0.5, '#34d399', false);
                }
            }
        }

        // 2. Active user-dragged tether
        if (state.draggingFrom && state.phase === 'PLAYING') {
            const src = state.draggingFrom;
            const startX = src.x + src.w;
            const startY = src.y + src.h * 0.5;
            drawEnergyBeam(startX, startY, state.pointer.x, state.pointer.y, src.accent, true);

            // Glowing probe tip at pointer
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
        const compact = state.width < 680 || state.height < 520;

        // --- Column 1: Element Cards ---
        for (const node of state.elementNodes) {
            const isSelected = state.draggingFrom && state.draggingFrom.id === node.id;
            ctx.save();

            if (node.pulse > 0) {
                ctx.shadowColor = '#34d399';
                ctx.shadowBlur = 24 * node.pulse;
            } else if (isSelected) {
                ctx.shadowColor = node.accent;
                ctx.shadowBlur = 18;
            }

            drawRoundedRect(node.x, node.y, node.w, node.h, 12);
            ctx.fillStyle = node.completed
                ? 'rgba(6, 78, 59, 0.55)'
                : isSelected
                    ? 'rgba(30, 41, 59, 0.98)'
                    : 'rgba(15, 23, 42, 0.92)';
            ctx.fill();

            ctx.lineWidth = node.completed || isSelected ? 2.2 : 1.3;
            ctx.strokeStyle = node.completed
                ? '#34d399'
                : isSelected
                    ? node.accent
                    : 'rgba(148, 163, 184, 0.28)';
            ctx.stroke();
            ctx.restore();

            // Left accent stripe
            ctx.save();
            drawRoundedRect(node.x + 4, node.y + 6, 4, node.h - 12, 2);
            ctx.fillStyle = node.completed ? '#34d399' : node.accent;
            ctx.fill();
            ctx.restore();

            // Atomic number badge
            ctx.font = `700 ${compact ? 10 : 11}px "JetBrains Mono", monospace`;
            ctx.fillStyle = node.accent;
            ctx.textAlign = 'left';
            ctx.fillText(`#${node.atomicNumber}`, node.x + 15, node.y + (compact ? 17 : 21));

            // Element Name
            ctx.font = `800 ${compact ? 13 : 16}px "Inter", sans-serif`;
            ctx.fillStyle = '#f8fafc';
            ctx.fillText(node.name, node.x + 15, node.y + (compact ? 34 : 43));

            // Category / Bond status indicators
            if (!compact) {
                ctx.font = '500 11px "Inter", sans-serif';
                ctx.fillStyle = '#94a3b8';
                ctx.fillText(node.category, node.x + 15, node.y + 61);
            }

            // Two mini status dots (Symbol + Property)
            const dotY = node.y + node.h - (compact ? 10 : 13);
            ctx.beginPath();
            ctx.arc(node.x + node.w - 28, dotY, 4, 0, Math.PI * 2);
            ctx.fillStyle = node.symbolMatched ? '#fbbf24' : 'rgba(148,163,184,0.25)';
            ctx.fill();

            ctx.beginPath();
            ctx.arc(node.x + node.w - 16, dotY, 4, 0, Math.PI * 2);
            ctx.fillStyle = node.propertyMatched ? '#34d399' : 'rgba(148,163,184,0.25)';
            ctx.fill();

            // Output Connector Port on right edge
            ctx.beginPath();
            ctx.arc(node.x + node.w, node.y + node.h * 0.5, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = node.completed ? '#34d399' : node.accent;
            ctx.fill();
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        // --- Column 2: Symbol Nodes ---
        for (const sym of state.symbolNodes) {
            ctx.save();
            drawRoundedRect(sym.x, sym.y, sym.w, sym.h, 12);
            ctx.fillStyle = sym.matched ? 'rgba(120, 53, 15, 0.45)' : 'rgba(15, 23, 42, 0.92)';
            ctx.fill();
            ctx.lineWidth = sym.matched ? 2.2 : 1.3;
            ctx.strokeStyle = sym.matched ? '#fbbf24' : 'rgba(251, 191, 36, 0.35)';
            ctx.stroke();
            ctx.restore();

            // Periodic Table Style Chemical Symbol
            ctx.font = `800 ${compact ? 18 : 24}px "JetBrains Mono", monospace`;
            ctx.fillStyle = sym.matched ? '#fde68a' : '#fbbf24';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sym.symbol, sym.x + sym.w * 0.5, sym.y + sym.h * 0.5);
            ctx.textBaseline = 'alphabetic';

            // Left input port
            ctx.beginPath();
            ctx.arc(sym.x, sym.y + sym.h * 0.5, 5, 0, Math.PI * 2);
            ctx.fillStyle = sym.matched ? '#fbbf24' : '#64748b';
            ctx.fill();
        }

        // --- Column 3: Property Nodes ---
        for (const prop of state.propertyNodes) {
            ctx.save();
            drawRoundedRect(prop.x, prop.y, prop.w, prop.h, 12);
            ctx.fillStyle = prop.matched ? 'rgba(6, 78, 59, 0.5)' : 'rgba(15, 23, 42, 0.92)';
            ctx.fill();
            ctx.lineWidth = prop.matched ? 2.2 : 1.3;
            ctx.strokeStyle = prop.matched ? '#34d399' : 'rgba(52, 211, 153, 0.32)';
            ctx.stroke();
            ctx.restore();

            ctx.textAlign = 'left';
            ctx.font = `700 ${compact ? 11 : 13}px "Inter", sans-serif`;
            ctx.fillStyle = prop.matched ? '#a7f3d0' : '#f1f5f9';
            ctx.fillText(
                prop.propertyTitle,
                prop.x + 14,
                prop.y + (compact ? prop.h * 0.46 : prop.h * 0.44)
            );

            ctx.font = `500 ${compact ? 9.5 : 11}px "JetBrains Mono", monospace`;
            ctx.fillStyle = prop.matched ? '#6ee7b7' : '#94a3b8';
            ctx.fillText(
                prop.propertySub,
                prop.x + 14,
                prop.y + (compact ? prop.h * 0.78 : prop.h * 0.74)
            );

            // Left input port
            ctx.beginPath();
            ctx.arc(prop.x, prop.y + prop.h * 0.5, 5, 0, Math.PI * 2);
            ctx.fillStyle = prop.matched ? '#34d399' : '#64748b';
            ctx.fill();
        }
    }

    function renderBlockers() {
        for (const b of state.blockers) {
            ctx.save();
            ctx.translate(b.x, b.y);

            // Outer warning aura
            const grad = ctx.createRadialGradient(0, 0, b.radius * 0.2, 0, 0, b.radius * 1.65);
            grad.addColorStop(0, 'rgba(244, 63, 94, 0.45)');
            grad.addColorStop(1, 'rgba(244, 63, 94, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(0, 0, b.radius * 1.65, 0, Math.PI * 2);
            ctx.fill();

            // Rotating hazard ring
            ctx.save();
            ctx.rotate(b.angle);
            ctx.strokeStyle = '#fb7185';
            ctx.lineWidth = 2.2;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, b.radius + 3, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            // Core sphere
            ctx.beginPath();
            ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#881337';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#fda4af';
            ctx.stroke();

            // Label
            ctx.font = '800 9px "JetBrains Mono", monospace';
            ctx.fillStyle = '#ffe4e6';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(b.label, 0, 0);

            ctx.restore();
        }
    }

    function renderEffectsAndStatus() {
        // Particles
        for (const p of state.particles) {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Floating Texts
        for (const ft of state.floatingTexts) {
            ctx.save();
            ctx.globalAlpha = ft.alpha;
            ctx.font = '800 12px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = ft.color;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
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
            state.stunTimer > 0 ? 'rgba(136, 19, 55, 0.85)' : 'rgba(15, 23, 42, 0.88)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle =
            state.stunTimer > 0 ? 'rgba(251, 113, 133, 0.6)' : 'rgba(56, 189, 248, 0.25)';
        ctx.stroke();

        ctx.font = `${W < 640 ? 11 : 12.5}px "Inter", sans-serif`;
        ctx.fillStyle = state.stunTimer > 0 ? '#fecdd3' : '#cbd5e1';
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

        renderBackground();
        renderConnections();
        renderNodes();
        renderBlockers();
        renderEffectsAndStatus();

        ctx.restore();
    }

    // =========================================================================
    // 10. RESIZE & MAIN ANIMATION LOOP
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
        // Pre-populate Level 1 layout behind the Start Modal for visual polish
        const previewItems = ELEMENT_POOLS.level1;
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
        computeLayout();
        requestAnimationFrame(gameLoop);
    };
})();
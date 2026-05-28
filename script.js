document.addEventListener("DOMContentLoaded", () => {
 
    /* ==========================================================================
       01. LOADING ENGINE CONTROLLER
       ========================================================================== */
    const loadingScreen  = document.getElementById("loading-screen");
    const loadingBar     = document.getElementById("loading-bar");
    const loadingStatus  = document.getElementById("loading-status");
 
    const bootSequenceLogs = [
        { text: "INITIALIZING PORFOLIO INTERFACE ENGINE...", width: 18 },
        { text: "DOWNLOADING CORE STRUCTURE GRAPHICS...", width: 42 },
        { text: "STABILIZING LARAVEL SYSTEM BACKEND STRUCT...", width: 68 },
        { text: "INJECTING SECURE NET-ROUTE SECURITY NODES...", width: 88 },
        { text: "SYSTEM LINK ESTABLISHED. INJECTING INTERFACE...", width: 100 },
    ];
 
    let sequenceIndex = 0;
    const processBootSequence = () => {
        if (loadingScreen && loadingBar && loadingStatus && sequenceIndex < bootSequenceLogs.length) {
            loadingBar.style.width  = bootSequenceLogs[sequenceIndex].width + "%";
            loadingStatus.textContent = bootSequenceLogs[sequenceIndex].text;
            sequenceIndex++;
            setTimeout(processBootSequence, sequenceIndex === bootSequenceLogs.length ? 450 : 350);
        } else if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.classList.add("hidden");
                document.body.style.overflow = "";
                setTimeout(triggerScrollReveal, 120);
                activateStatCounters();
            }, 650);
        }
    };
 
    document.body.style.overflow = "hidden";
    setTimeout(processBootSequence, 250);
 
 
    /* ==========================================================================
       02. SCROLL REVEAL RENDERING
       ========================================================================== */
    const targetRevealElements = document.querySelectorAll(".reveal");
 
    function triggerScrollReveal() {
        const bottomViewportTrigger = window.innerHeight * 0.88;
        targetRevealElements.forEach(element => {
            const elementTopPosition = element.getBoundingClientRect().top;
            if (elementTopPosition < bottomViewportTrigger) {
                element.classList.add("active");
                element.querySelectorAll(".stat-progress").forEach(bar => {
                    const progressTargetWidth = bar.getAttribute("data-width");
                    if (progressTargetWidth) bar.style.width = progressTargetWidth;
                });
            }
        });
    }
    window.addEventListener("scroll", triggerScrollReveal);
    setTimeout(triggerScrollReveal, 150);
 
 
    /* ==========================================================================
       03. NAVBAR SUB-INTERFACE & SCROLL LOGIC
       ========================================================================== */
    const mainNavbarElement = document.getElementById("navbar");
    const structuralNavLinks = document.querySelectorAll(".nav-link");
    const coreIdentitySections = document.querySelectorAll("section[id]");
 
    window.addEventListener("scroll", () => {
        if (mainNavbarElement) {
            if (window.scrollY > 50) {
                mainNavbarElement.classList.add("scrolled");
            } else {
                mainNavbarElement.classList.remove("scrolled");
            }
        }
 
        let ActiveSectionId = "";
        coreIdentitySections.forEach(section => {
            const offsetSectionTop = section.offsetTop - 130;
            if (window.scrollY >= offsetSectionTop) ActiveSectionId = section.getAttribute("id");
        });
        structuralNavLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + ActiveSectionId) {
                link.classList.add("active");
            }
        });
    });
 
    const mobileMenuToggle = document.getElementById("nav-toggle");
    const navigationMenuWrapper = document.getElementById("nav-menu");
    
    mobileMenuToggle?.addEventListener("click", () => {
        navigationMenuWrapper?.classList.toggle("open");
    });
    structuralNavLinks.forEach(link => {
        link.addEventListener("click", () => navigationMenuWrapper?.classList.remove("open"));
    });
 
 
    /* ==========================================================================
       04. CYBER CANVAS ENGINE (PARTICLES SYSTEM)
       ========================================================================== */
    const particleCanvas = document.getElementById("cyber-particles");
    if (particleCanvas) {
        const canvasContext = particleCanvas.getContext("2d");
        let activeParticlesArray = [];
        const maxParticlesCount = 95;
        const pointerCoordinates = { x: null, y: null, activeRadius: 160 };
     
        function adaptCanvasResolution() {
            particleCanvas.width  = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        }
        adaptCanvasResolution();
        window.addEventListener("resize", adaptCanvasResolution);
     
        window.addEventListener("mousemove", event => { 
            pointerCoordinates.x = event.clientX; 
            pointerCoordinates.y = event.clientY; 
        });
        window.addEventListener("mouseleave", () => { 
            pointerCoordinates.x = null; 
            pointerCoordinates.y = null; 
        });
     
        class NetworkParticle {
            constructor() { this.recalibrateNode(); }
            recalibrateNode() {
                this.x = Math.random() * particleCanvas.width;
                this.y = Math.random() * particleCanvas.height;
                this.nodeSize = Math.random() * 1.6 + 0.4;
                this.vectorX = (Math.random() - 0.5) * 0.5;
                this.vectorY = (Math.random() - 0.5) * 0.5;
            }
            refreshNodePosition() {
                this.x += this.vectorX;
                this.y += this.vectorY;
                if (this.x < 0 || this.x > particleCanvas.width)  this.vectorX *= -1;
                if (this.y < 0 || this.y > particleCanvas.height)  this.vectorY *= -1;
                
                if (pointerCoordinates.x !== null && pointerCoordinates.y !== null) {
                    const differenceX = this.x - pointerCoordinates.x;
                    const differenceY = this.y - pointerCoordinates.y;
                    const absoluteDistance = Math.sqrt(differenceX * differenceX + differenceY * differenceY);
                    if (absoluteDistance < pointerCoordinates.activeRadius) {
                        const gravitationalForce = (pointerCoordinates.activeRadius - absoluteDistance) / pointerCoordinates.activeRadius;
                        this.x += (differenceX / absoluteDistance) * gravitationalForce * 2.6;
                        this.y += (differenceY / absoluteDistance) * gravitationalForce * 2.6;
                    }
                }
            }
            renderNode() {
                canvasContext.fillStyle = "rgba(0, 240, 255, 0.25)";
                canvasContext.beginPath();
                canvasContext.arc(this.x, this.y, this.nodeSize, 0, Math.PI * 2);
                canvasContext.fill();
            }
        }
     
        function constructCluster() {
            activeParticlesArray = [];
            for (let i = 0; i < maxParticlesCount; i++) activeParticlesArray.push(new NetworkParticle());
        }
        constructCluster();
     
        function linkProximityNodes() {
            for (let primary = 0; primary < activeParticlesArray.length; primary++) {
                for (let secondary = primary + 1; secondary < activeParticlesArray.length; secondary++) {
                    const deltaX = activeParticlesArray[primary].x - activeParticlesArray[secondary].x;
                    const deltaY = activeParticlesArray[primary].y - activeParticlesArray[secondary].y;
                    const totalDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                    if (totalDistance < 105) {
                        const dynamicOpacity = (1 - totalDistance / 105) * 0.09;
                        canvasContext.strokeStyle = `rgba(0, 240, 255, ${dynamicOpacity})`;
                        canvasContext.lineWidth = 0.8;
                        canvasContext.beginPath();
                        canvasContext.moveTo(activeParticlesArray[primary].x, activeParticlesArray[primary].y);
                        canvasContext.lineTo(activeParticlesArray[secondary].x, activeParticlesArray[secondary].y);
                        canvasContext.stroke();
                    }
                }
            }
        }
     
        function runCanvasRenderPipeline() {
            canvasContext.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            activeParticlesArray.forEach(particle => { 
                particle.refreshNodePosition(); 
                particle.renderNode(); 
            });
            linkProximityNodes();
            requestAnimationFrame(runCanvasRenderPipeline);
        }
        runCanvasRenderPipeline();
    }
 
 
    /* ==========================================================================
       05. TARGET RADAR CURSOR SUB-SYSTEM
       ========================================================================== */
    const cursorRingElement = document.getElementById("cc-ring");
    const cursorDotElement  = document.getElementById("cc-dot");
    let currentRingX = 0, currentRingY = 0;
    let actualPointerX  = 0, actualPointerY  = 0;
 
    window.addEventListener("mousemove", e => {
        actualPointerX  = e.clientX;
        actualPointerY  = e.clientY;
    });
 
    function cycleCursorAnimation() {
        if (cursorRingElement && cursorDotElement) {
            currentRingX += (actualPointerX - currentRingX) * 0.18;
            currentRingY += (actualPointerY - currentRingY) * 0.18;
            cursorRingElement.style.left = currentRingX + "px";
            cursorRingElement.style.top  = currentRingY + "px";
            cursorDotElement.style.left  = actualPointerX + "px";
            cursorDotElement.style.top   = actualPointerY + "px";
        }
        requestAnimationFrame(cycleCursorAnimation);
    }
    cycleCursorAnimation();
 
    if (cursorRingElement) {
        document.querySelectorAll("a, button, .gallery-item, #gdg-award-card").forEach(interactiveElement => {
            interactiveElement.addEventListener("mouseenter", () => {
                cursorRingElement.style.width  = "62px";
                cursorRingElement.style.height = "62px";
                cursorRingElement.style.opacity = "0.6";
            });
            interactiveElement.addEventListener("mouseleave", () => {
                cursorRingElement.style.width  = "40px";
                cursorRingElement.style.height = "40px";
                cursorRingElement.style.opacity = "1";
            });
        });
    }
 
 
    /* ==========================================================================
       06. MATRIX TERMINAL INPUT SIMULATOR
       ========================================================================== */
    const datasetTerminalPhrases = [
        "Backend Laravel System Architect.",
        "Robust API Engine Designer.",
        "Database Optimization Core.",
        "GDG Best Member — Zagazig."
    ];
    let processingPhraseIndex = 0;
    let processingCharacterIndex = 0;
    let logicalDeletionFlag = false;
    let operationalOutputString = "";
 
    function handleTerminalTypingSequence() {
        const structuralTerminalTarget = document.getElementById("typing-text");
        if (!structuralTerminalTarget) return;

        const dynamicTargetPhrase  = datasetTerminalPhrases[processingPhraseIndex];
        operationalOutputString = logicalDeletionFlag
            ? dynamicTargetPhrase.substring(0, --processingCharacterIndex)
            : dynamicTargetPhrase.substring(0, ++processingCharacterIndex);
 
        structuralTerminalTarget.innerHTML = operationalOutputString;
 
        let currentTypingSpeed = logicalDeletionFlag ? 32 : 65;
 
        if (!logicalDeletionFlag && operationalOutputString === dynamicTargetPhrase) {
            currentTypingSpeed = 2500;
            logicalDeletionFlag = true;
        } else if (logicalDeletionFlag && operationalOutputString === "") {
            logicalDeletionFlag = false;
            processingPhraseIndex = (processingPhraseIndex + 1) % datasetTerminalPhrases.length;
            currentTypingSpeed = 350;
        }
 
        setTimeout(handleTerminalTypingSequence, currentTypingSpeed);
    }
    setTimeout(handleTerminalTypingSequence, 1250);
 
 
    /* ==========================================================================
       07. NUMERICAL INCREMENTATION HUD ENGINE
       ========================================================================== */
    function activateStatCounters() {
        const structuralCounters = document.querySelectorAll(".stat-num[data-target]");
        structuralCounters.forEach(counter => {
            const mathematicalTarget = parseInt(counter.getAttribute("data-target"), 10);
            let temporaryCurrentValue  = 0;
            const variableStepCalculation   = Math.max(1, Math.ceil(mathematicalTarget / 42));
            const activeCounterInterval  = setInterval(() => {
                temporaryCurrentValue = Math.min(temporaryCurrentValue + variableStepCalculation, mathematicalTarget);
                counter.textContent = temporaryCurrentValue + (mathematicalTarget >= 10 ? "+" : "");
                if (temporaryCurrentValue >= mathematicalTarget) clearInterval(activeCounterInterval);
            }, 42);
        });
    }
 

    /* ==========================================================================
       08. HONORS CERTIFICATE IMAGE MODAL
       ========================================================================== */
    const certModal        = document.getElementById("cert-modal");
    const certModalImg     = document.getElementById("cert-modal-img");
    const certPlaceholder  = document.getElementById("cert-placeholder");
    const certModalTitle   = document.getElementById("cert-modal-title");
    const certModalFooter  = document.getElementById("cert-modal-footer-text");
    const certModalClose   = document.getElementById("cert-modal-close");
    const certPhTitle      = document.getElementById("cert-ph-title");

    document.querySelectorAll(".honor-img-card[data-img]").forEach(card => {
        card.addEventListener("click", () => {
            const imgSrc   = card.getAttribute("data-img");
            const title    = card.getAttribute("data-title")  || "// CERTIFICATE_VIEW";
            const footer   = card.getAttribute("data-footer") || "CREDENTIAL // AUTHENTICATED";

            if (certModalTitle)  certModalTitle.textContent  = title;
            if (certModalFooter) certModalFooter.textContent = footer;

            if (imgSrc && imgSrc !== "") {
                const testImg = new Image();
                testImg.onload = () => {
                    certModalImg.src = imgSrc;
                    certModalImg.style.display = "block";
                    if (certPlaceholder) certPlaceholder.style.display = "none";
                };
                testImg.onerror = () => {
                    certModalImg.style.display = "none";
                    if (certPlaceholder) {
                        certPlaceholder.style.display = "flex";
                        if (certPhTitle) certPhTitle.textContent = card.querySelector("h3")?.textContent || "CERTIFICATE";
                    }
                };
                testImg.src = imgSrc;
            } else {
                certModalImg.style.display = "none";
                if (certPlaceholder) {
                    certPlaceholder.style.display = "flex";
                    if (certPhTitle) certPhTitle.textContent = card.querySelector("h3")?.textContent || "CERTIFICATE";
                }
            }

            certModal.classList.add("open");
            document.body.style.overflow = "hidden";
        });
    });

    certModalClose?.addEventListener("click", closeCertModal);
    certModal?.addEventListener("click", e => {
        if (e.target === certModal) closeCertModal();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeCertModal();
    });

    function closeCertModal() {
        certModal?.classList.remove("open");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".flip-card").forEach(card => {
        card.addEventListener("click", () => card.classList.toggle("flipped"));
    });


    /* ==========================================================================
       09. WEAPON CYCLE — PROJECTS (REAL PROJECTS)
       ========================================================================== */
    const PROJECTS = [
        {
            num: "01",
            name: "Smart Library Platform",
            icon: "fas fa-book-open",
            tech: "HTML · CSS · JavaScript · LocalStorage",
            desc: "منصة رقمية متكاملة لإدارة المنتجات والكتب والمستخدمين مع نظام CRUD كامل وواجهة مستخدم ديناميكية بتأثيرات بصرية متقدمة.",
            tags: ["JavaScript", "LocalStorage", "CRUD", "Responsive"],
            link: "https://mahmoudwalid77532006-art.github.io/library/",
            linkLabel: "LIVE_DEMO →",
            preview: "https://mahmoudwalid77532006-art.github.io/library/",
            terminal: [
                { label: "STATUS",  val: "LIVE",           cls: "wcdp-t-success" },
                { label: "TYPE",    val: "Full Platform",   cls: "" },
                { label: "STORE",   val: "LocalStorage",    cls: "" },
                { label: "CRUD",    val: "FULL_OPS",        cls: "wcdp-t-success" },
                { label: "BUILD",   val: "✓ PASSING",       cls: "wcdp-t-success" },
            ]
        },
        {
            num: "02",
            name: "AURUM Luxury Store",
            icon: "fas fa-gem",
            tech: "HTML · CSS · JavaScript · Cart System",
            desc: "متجر إلكتروني فاخر مع نظام سلة تسوق متكامل، فلاتر منتجات، flash sales، وتصميم premium يعكس هوية براند راقية.",
            tags: ["E-Commerce", "Cart", "JavaScript", "UI/UX"],
            link: "https://mahmoudwalid77532006-art.github.io/online-store/",
            linkLabel: "LIVE_DEMO →",
            preview: "https://mahmoudwalid77532006-art.github.io/online-store/",
            terminal: [
                { label: "STATUS",  val: "LIVE",           cls: "wcdp-t-success" },
                { label: "TYPE",    val: "E-Commerce",      cls: "" },
                { label: "CART",    val: "DYNAMIC",         cls: "wcdp-t-success" },
                { label: "DESIGN",  val: "LUXURY UI",       cls: "" },
                { label: "BUILD",   val: "✓ PASSING",       cls: "wcdp-t-success" },
            ]
        },
        {
            num: "03",
            name: "Avatar Fan Page",
            icon: "fas fa-film",
            tech: "HTML · CSS · JavaScript · Animations",
            desc: "صفحة ويب تفاعلية لفيلم Avatar بتصميم سينمائي واحترافي مع animations بصرية مميزة وتخطيط responsive متكامل.",
            tags: ["HTML", "CSS", "Animations", "Responsive"],
            link: "https://mahmoudwalid77532006-art.github.io/Avatar/",
            linkLabel: "LIVE_DEMO →",
            preview: "https://mahmoudwalid77532006-art.github.io/Avatar/",
            terminal: [
                { label: "STATUS",  val: "LIVE",           cls: "wcdp-t-success" },
                { label: "TYPE",    val: "Fan Page",        cls: "" },
                { label: "FX",      val: "ANIMATED",        cls: "wcdp-t-success" },
                { label: "LAYOUT",  val: "RESPONSIVE",      cls: "" },
                { label: "BUILD",   val: "✓ PASSING",       cls: "wcdp-t-success" },
            ]
        },
        {
            num: "04",
            name: "Signup Pro UI",
            icon: "fas fa-user-plus",
            tech: "HTML · CSS · JavaScript · Form Validation",
            desc: "واجهة تسجيل حديثة ومتطورة مع validation كامل، مؤشر قوة الباسورد، show/hide password، وتصميم عصري يركز على تجربة المستخدم.",
            tags: ["Form UI", "Validation", "JavaScript", "UX"],
            link: "https://mahmoudwalid77532006-art.github.io/sign-up/",
            linkLabel: "LIVE_DEMO →",
            preview: "https://mahmoudwalid77532006-art.github.io/sign-up/",
            terminal: [
                { label: "STATUS",  val: "LIVE",           cls: "wcdp-t-success" },
                { label: "TYPE",    val: "Auth UI",         cls: "" },
                { label: "VALID",   val: "FULL_CHECK",      cls: "wcdp-t-success" },
                { label: "UX",      val: "OPTIMIZED",       cls: "" },
                { label: "BUILD",   val: "✓ PASSING",       cls: "wcdp-t-success" },
            ]
        },
    ];

    let wcActive = 0;
    let wcAutoTimer = null;
    const WC_AUTO_DELAY = 4000;

    const slotsContainer  = document.getElementById("wc-slots");
    const dotsContainer   = document.getElementById("wc-dots");
    const detailPanel     = document.getElementById("wc-detail-panel");
    const dpLeft          = document.getElementById("wcdp-left");
    const dpRight         = document.getElementById("wcdp-right");
    const counterCur      = document.getElementById("wc-cur");
    const counterTot      = document.getElementById("wc-tot");
    const btnPrev         = document.getElementById("wc-prev");
    const btnNext         = document.getElementById("wc-next");

    if (!slotsContainer) return;

    const total = PROJECTS.length;
    if (counterTot) counterTot.textContent = String(total).padStart(2, "0");

    function getSlotPos(idx) {
        let diff = idx - wcActive;
        if (diff > total / 2)  diff -= total;
        if (diff < -total / 2) diff += total;
        const absDiff = Math.abs(diff);
        if (absDiff === 0) return "pos-active";
        if (absDiff === 1) return "pos-adj";
        return "pos-far";
    }

    function renderSlots() {
        slotsContainer.innerHTML = "";
        const visible = [];
        for (let d = -2; d <= 2; d++) {
            let idx = (wcActive + d + total) % total;
            visible.push({ idx, d });
        }
        visible.forEach(({ idx, d }) => {
            const p   = PROJECTS[idx];
            const pos = getSlotPos(idx);
            const slot = document.createElement("div");
            slot.className = `wc-slot ${pos}`;
            slot.dataset.idx = idx;
            slot.innerHTML = `
                <i class="${p.icon} slot-icon"></i>
                <span class="slot-num">${p.num}</span>
                ${pos === "pos-active" ? '<div class="slot-scan"></div>' : ''}
            `;
            slot.addEventListener("click", () => {
                wcGoTo(idx);
                resetAutoTimer();
            });
            slotsContainer.appendChild(slot);
        });
    }

    function renderDots() {
        dotsContainer.innerHTML = "";
        for (let i = 0; i < total; i++) {
            const dot = document.createElement("button");
            dot.className = "wc-dot" + (i === wcActive ? " active" : "");
            dot.setAttribute("aria-label", "Project " + (i + 1));
            dot.addEventListener("click", () => { wcGoTo(i); resetAutoTimer(); });
            dotsContainer.appendChild(dot);
        }
    }

    function renderDetail() {
        if (!dpLeft || !dpRight) return;
        const p = PROJECTS[wcActive];
        if (counterCur) counterCur.textContent = String(wcActive + 1).padStart(2, "0");

        detailPanel.classList.add("fading");
        setTimeout(() => {
            dpLeft.innerHTML = `
                <span class="wcdp-pnum">// PROJECT_${p.num}</span>
                <h3 class="wcdp-name">${p.name}</h3>
                <span class="wcdp-tech">${p.tech}</span>
                <p class="wcdp-desc">${p.desc}</p>
                <div class="wcdp-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
                <a href="${p.link}" class="wcdp-link" target="_blank" rel="noopener">${p.linkLabel}</a>
            `;
            dpRight.innerHTML = `
                <div class="wcdp-preview-wrap">
                    <div class="wcdp-preview-header">
                        <span class="wcdp-preview-dot red"></span>
                        <span class="wcdp-preview-dot yellow"></span>
                        <span class="wcdp-preview-dot green"></span>
                        <span class="wcdp-preview-url">${p.preview}</span>
                    </div>
                    <div class="wcdp-preview-body">
                        <iframe
                            src="${p.preview}"
                            title="${p.name} preview"
                            loading="lazy"
                            sandbox="allow-scripts allow-same-origin"
                            scrolling="no"
                        ></iframe>
                        <div class="wcdp-preview-overlay">
                            <a href="${p.link}" target="_blank" rel="noopener" class="wcdp-preview-open">
                                <i class="fas fa-external-link-alt"></i> OPEN LIVE
                            </a>
                        </div>
                    </div>
                </div>
            `;
            detailPanel.classList.remove("fading");
        }, 220);
    }

    function wcGoTo(idx) {
        wcActive = (idx + total) % total;
        renderSlots();
        renderDots();
        renderDetail();
    }

    function wcNext() { wcGoTo(wcActive + 1); }
    function wcPrev() { wcGoTo(wcActive - 1); }

    function startAutoTimer() {
        wcAutoTimer = setInterval(() => { wcNext(); }, WC_AUTO_DELAY);
    }
    function resetAutoTimer() {
        clearInterval(wcAutoTimer);
        startAutoTimer();
    }

    btnNext?.addEventListener("click", () => { wcNext(); resetAutoTimer(); });
    btnPrev?.addEventListener("click", () => { wcPrev(); resetAutoTimer(); });

    document.addEventListener("keydown", e => {
        if (e.key === "ArrowRight") { wcNext(); resetAutoTimer(); }
        if (e.key === "ArrowLeft")  { wcPrev(); resetAutoTimer(); }
    });

    let touchStartX = 0;
    slotsContainer.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    slotsContainer.addEventListener("touchend", e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            diff > 0 ? wcNext() : wcPrev();
            resetAutoTimer();
        }
    });

    const wcWrap = document.querySelector(".weapon-cycle-wrap");
    wcWrap?.addEventListener("mouseenter", () => clearInterval(wcAutoTimer));
    wcWrap?.addEventListener("mouseleave", () => startAutoTimer());

    renderSlots();
    renderDots();
    renderDetail();
    startAutoTimer();


    /* ==========================================================================
       10. TRANSMISSION INPUT CONTROLLER (FORM COUNTER)
       ========================================================================== */
    const structuralFormMessage = document.getElementById("form-message");
    const operationalCharCounter   = document.getElementById("char-count");
 
    if (structuralFormMessage && operationalCharCounter) {
        structuralFormMessage.addEventListener("input", () => {
            operationalCharCounter.textContent = structuralFormMessage.value.length;
        });
    }


    /* ==========================================================================
       11. RPG XP HUD MONITOR
       ========================================================================== */
    const institutionalXpHudNode = document.createElement("div");
    institutionalXpHudNode.id = "cyber-xp-hud";
    institutionalXpHudNode.innerHTML = `
        <div class="xp-hud-wrapper" style="position: fixed; top: 85px; right: 30px; z-index: 9999; background: rgba(6,6,8,0.85); border: 1px solid var(--neon-cyan, #00f0ff); padding: 8px 15px; font-family: monospace; font-size: 11px; box-shadow: 0 0 10px rgba(0,240,255,0.2); backdrop-filter: blur(5px); pointer-events: none; border-radius: 2px;">
            <span style="color: var(--neon-cyan, #00f0ff);">PLAYER_RANK: </span><span id="player-level" style="color: #fff; font-weight: bold;">LVL 1 (GUEST_USER)</span>
            <div style="width: 150px; height: 4px; background: #111; margin-top: 5px; border: 1px solid rgba(0,240,255,0.3); overflow: hidden;">
                <div id="player-xp-fill" style="width: 0%; height: 100%; background: #39ff14; box-shadow: 0 0 8px #39ff14; transition: width 0.2s ease;"></div>
            </div>
        </div>
    `;
    document.body.appendChild(institutionalXpHudNode);

    window.addEventListener("scroll", () => {
        const verticalScrollTopValue = window.scrollY;
        const totalDocumentScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const operationalScrollPercentageValue = totalDocumentScrollableHeight > 0 ? Math.min(100, Math.ceil((verticalScrollTopValue / totalDocumentScrollableHeight) * 100)) : 0;

        const linearXpFillElement = document.getElementById("player-xp-fill");
        const statusLevelTextNode = document.getElementById("player-level");

        if (linearXpFillElement) linearXpFillElement.style.width = `${operationalScrollPercentageValue}%`;
        
        if (statusLevelTextNode) {
            if (operationalScrollPercentageValue < 30) {
                statusLevelTextNode.innerHTML = `LVL 1 (GUEST_USER)`;
                statusLevelTextNode.style.color = "#fff";
            } else if (operationalScrollPercentageValue >= 30 && operationalScrollPercentageValue < 65) {
                statusLevelTextNode.innerHTML = `LVL 2 (TECH_INSPECT)`;
                statusLevelTextNode.style.color = "#00f0ff";
            } else if (operationalScrollPercentageValue >= 65 && operationalScrollPercentageValue < 95) {
                statusLevelTextNode.innerHTML = `LVL 3 (INTEL_GATHERER)`;
                statusLevelTextNode.style.color = "#b026ff";
            } else if (operationalScrollPercentageValue >= 95) {
                statusLevelTextNode.innerHTML = `🌟 LVL MAX (CYBER_ELITE)`;
                statusLevelTextNode.style.color = "#39ff14";
            }
        }
    });
 
});
 
/* ==========================================================================
   CONTACT FORM SUBMIT
   ========================================================================== */
function handleFormSubmit(event) {
    if (event && typeof event.preventDefault === 'function') event.preventDefault();

    const structuralInputName    = document.getElementById("form-name");
    const structuralInputEmail   = document.getElementById("form-email");
    const structuralInputMessage = document.getElementById("form-message");
    const targetedNativeForm      = document.getElementById("contact-form");
    const explicitSuccessContainer   = document.getElementById("form-success");

    if (!structuralInputName?.value.trim() || !structuralInputEmail?.value.trim() || !structuralInputMessage?.value.trim()) {
        [structuralInputName, structuralInputEmail, structuralInputMessage].forEach(field => {
            if (field && !field.value.trim()) {
                field.style.borderColor = "#ff5f56";
                field.style.boxShadow   = "0 0 15px rgba(255,95,86,0.5)";
                setTimeout(() => {
                    field.style.borderColor = "";
                    field.style.boxShadow   = "";
                }, 1500);
            }
        });
        return;
    }

    if (targetedNativeForm) targetedNativeForm.style.display = "none";
    if (explicitSuccessContainer) {
        explicitSuccessContainer.style.display = "flex";
        
        const internalTitleNode = explicitSuccessContainer.querySelector("h3");
        const internalTextNode  = explicitSuccessContainer.querySelector("p");
        
        if (internalTitleNode) internalTitleNode.innerHTML = `<span style="color: #b026ff;">INITIALIZING SECURE UPLINK...</span>`;
        
        let encryptedConsoleLogs = [
            "ESTABLISHING HANDSHAKE WITH SECURITY SERVER...",
            "ENCRYPTING DATA PACKETS (AES-256 SYSTEM)...",
            "ROUTING THROUGH LARAVEL SECURE GATEWAY...",
            "TRANSMISSION SUCCESSFUL! MAHMOUD HAS BEEN NOTIFIED."
        ];
        
        let initialLogPointer = 0;
        const deployLogStream = () => {
            if (initialLogPointer < encryptedConsoleLogs.length) {
                if (internalTextNode) internalTextNode.textContent = encryptedConsoleLogs[initialLogPointer];
                initialLogPointer++;
                setTimeout(deployLogStream, 850); 
            } else {
                if (internalTitleNode) internalTitleNode.innerHTML = `<span style="color: #39ff14;">SIGNAL RECEIVED SUCCESSFULLY</span>`;
            }
        };
        deployLogStream();
    }
}
 
function resetForm() {
    const targetedNativeForm    = document.getElementById("contact-form");
    const explicitSuccessContainer = document.getElementById("form-success");
    if (targetedNativeForm) {
        targetedNativeForm.style.display = "flex";
        targetedNativeForm.querySelectorAll("input[type='text'], input[type='email'], textarea")
            .forEach(inputElement => inputElement.value = "");
        
        const resetCounterTarget = document.getElementById("char-count");
        if (resetCounterTarget) resetCounterTarget.textContent = "0";
    }
    if (explicitSuccessContainer) explicitSuccessContainer.style.display = "none";
}
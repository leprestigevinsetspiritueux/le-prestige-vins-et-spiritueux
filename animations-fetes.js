// ============================================
// LE PRESTIGE — ANIMATIONS DES FÊTES
// ============================================

(function () {
    "use strict";

    if (document.getElementById("scene-fetes")) return;

    const scene = document.createElement("div");
    scene.id = "scene-fetes";
    scene.setAttribute("aria-hidden", "true");
    document.body.appendChild(scene);

    const styles = document.createElement("style");

    styles.textContent = `
        #scene-fetes {
            position: fixed;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 9990;
        }

        /* FLOCONS ET ÉTOILES */
        .flocon-fete {
            position: absolute;
            top: -40px;
            color: #fffaf0;
            opacity: 0;
            text-shadow: 0 0 8px rgba(212,175,55,0.8);
            animation: chute-flocon linear infinite;
            will-change: transform;
        }

        @keyframes chute-flocon {
            0% {
                transform: translate3d(0,-40px,0) rotate(0deg);
                opacity: 0;
            }
            10% { opacity: 0.85; }
            90% { opacity: 0.8; }
            100% {
                transform: translate3d(70px,105vh,0) rotate(360deg);
                opacity: 0;
            }
        }

        /* FLÛTES DE CHAMPAGNE */
        .flute-fete {
            position: absolute;
            bottom: -90px;
            font-size: 42px;
            opacity: 0;
            filter: drop-shadow(0 0 9px rgba(212,175,55,0.9));
            animation: apparition-flute 9s ease-in-out forwards;
            will-change: transform, opacity;
        }

        @keyframes apparition-flute {
            0% {
                transform: translateY(0) rotate(-8deg) scale(0.7);
                opacity: 0;
            }
            20% {
                opacity: 1;
            }
            50% {
                transform: translateY(-45vh) rotate(8deg) scale(1);
                opacity: 1;
            }
            85% { opacity: 0.9; }
            100% {
                transform: translateY(-75vh) rotate(-5deg) scale(0.85);
                opacity: 0;
            }
        }

        /* ÉTOILES DORÉES ET ÉCLATS LUMINEUX */
        .etoile-doree {
            position: absolute;
            color: #E8C77A;
            text-shadow: 0 0 6px #D4AF37, 0 0 14px rgba(212,175,55,0.8);
            animation: scintillement-dore ease-in-out infinite;
            pointer-events: none;
            will-change: transform, opacity;
        }

        @keyframes scintillement-dore {
            0%, 100% {
                opacity: 0.2;
                transform: scale(0.65) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1.35) rotate(45deg);
            }
        }

        .eclat-dore {
            position: absolute;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #FFE7A0;
            box-shadow: 0 0 8px 3px rgba(212,175,55,0.65);
            animation: apparition-eclat 2.8s ease-in-out infinite;
            pointer-events: none;
        }

        @keyframes apparition-eclat {
            0%, 100% { opacity: 0; transform: scale(0.3); }
            45% { opacity: 0.95; transform: scale(1.4); }
        }

        /* BULLES DORÉES */
        .bulle-flute {
            position: absolute;
            color: #E8C77A;
            font-size: 11px;
            text-shadow: 0 0 8px #D4AF37;
            animation: bulle-monte 2.5s ease-out infinite;
        }

        @keyframes bulle-monte {
            0% {
                transform: translateY(0) scale(0.4);
                opacity: 0;
            }
            40% { opacity: 1; }
            100% {
                transform: translateY(-35px) scale(1.2);
                opacity: 0;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .flocon-fete,
            .flute-fete,
            .bulle-flute {
                animation: none !important;
                display: none !important;
            }
        }
    `;

    document.head.appendChild(styles);

    // Étoiles dorées scintillantes
    const symbolesEtoiles = ["✦", "✧", "✴"];

    for (let i = 0; i < 22; i++) {
        const etoile = document.createElement("span");
        etoile.className = "etoile-doree";
        etoile.textContent = symbolesEtoiles[Math.floor(Math.random() * symbolesEtoiles.length)];
        etoile.style.left = Math.random() * 100 + "vw";
        etoile.style.top = Math.random() * 100 + "vh";
        etoile.style.fontSize = (9 + Math.random() * 13) + "px";
        etoile.style.animationDuration = (2 + Math.random() * 3) + "s";
        etoile.style.animationDelay = (Math.random() * 3) + "s";
        scene.appendChild(etoile);
    }

    // Éclats lumineux ponctuels
    for (let i = 0; i < 10; i++) {
        const eclat = document.createElement("span");
        eclat.className = "eclat-dore";
        eclat.style.left = Math.random() * 100 + "vw";
        eclat.style.top = Math.random() * 100 + "vh";
        eclat.style.animationDelay = Math.random() * 3 + "s";
        scene.appendChild(eclat);
    }

    // Génération des flocons
    const symbolesFlocons = ["❄", "✦", "✧"];

    for (let i = 0; i < 35; i++) {
        const flocon = document.createElement("span");

        flocon.className = "flocon-fete";
        flocon.textContent =
            symbolesFlocons[Math.floor(Math.random() * symbolesFlocons.length)];

        flocon.style.left = Math.random() * 100 + "vw";
        flocon.style.fontSize = (10 + Math.random() * 15) + "px";
        flocon.style.animationDuration = (9 + Math.random() * 12) + "s";
        flocon.style.animationDelay = (-Math.random() * 20) + "s";

        scene.appendChild(flocon);
    }

    // Apparition occasionnelle des flûtes
    function creerFlute() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const flute = document.createElement("span");
        flute.className = "flute-fete";
        flute.textContent = "🥂";
        flute.style.left = (10 + Math.random() * 75) + "vw";

        scene.appendChild(flute);

        // Quelques bulles autour de la flûte
        for (let i = 0; i < 5; i++) {
            const bulle = document.createElement("span");
            bulle.className = "bulle-flute";
            bulle.textContent = "✧";
            bulle.style.left = (Math.random() * 55 - 20) + "px";
            bulle.style.top = (Math.random() * 35 + 5) + "px";
            bulle.style.animationDelay = (Math.random() * 1.5) + "s";

            flute.appendChild(bulle);
        }

        setTimeout(() => flute.remove(), 9500);
    }

    // Première apparition puis intervalle aléatoire
    [0, 1200, 2400].forEach(delai => {
        setTimeout(creerFlute, delai);
    });

    setInterval(creerFlute, 4500);

    console.log("Animations festives du Prestige initialisées.");
})();

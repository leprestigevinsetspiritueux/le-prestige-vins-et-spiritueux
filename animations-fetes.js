// ============================================
// LE PRESTIGE — NOËL & NOUVEL AN 2027
// ============================================

(function () {
    "use strict";

    const scene = document.getElementById("scene-fetes") ||
        document.createElement("div");

    scene.id = "scene-fetes";
    scene.setAttribute("aria-hidden", "true");

    if (!scene.isConnected) document.body.appendChild(scene);

    const compte = document.getElementById("compte-rebours-fetes");
    const titre = document.getElementById("titre-compte-rebours");
    const message = document.getElementById("message-compte-rebours");
    const chiffres = document.querySelector(".compte-rebours-chiffres");

    const styles = document.createElement("style");

    styles.textContent = `
        #scene-fetes {
            position: fixed;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 9990;
        }

        /* ÉTOILES ET ÉCLATS DORÉS */
        .etoile-doree {
            position: absolute;
            color: #E8C77A;
            text-shadow: 0 0 6px #D4AF37, 0 0 14px rgba(212,175,55,.8);
            animation: scintillement-dore ease-in-out infinite;
            pointer-events: none;
        }

        @keyframes scintillement-dore {
            0%, 100% { opacity: .2; transform: scale(.65) rotate(0deg); }
            50% { opacity: 1; transform: scale(1.35) rotate(45deg); }
        }

        .eclat-dore {
            position: absolute;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #FFE7A0;
            box-shadow: 0 0 8px 3px rgba(212,175,55,.65);
            animation: apparition-eclat 2.8s ease-in-out infinite;
        }

        @keyframes apparition-eclat {
            0%, 100% { opacity: 0; transform: scale(.3); }
            45% { opacity: .95; transform: scale(1.4); }
        }

        /* NOËL : FLOCONS */
        .flocon-fete {
            position: absolute;
            top: -40px;
            color: #fffaf0;
            opacity: 0;
            text-shadow: 0 0 8px rgba(212,175,55,.8);
            animation: chute-flocon linear infinite;
            will-change: transform;
        }

        @keyframes chute-flocon {
            0% { transform: translate3d(0,-40px,0) rotate(0deg); opacity: 0; }
            10% { opacity: .85; }
            90% { opacity: .8; }
            100% { transform: translate3d(70px,105vh,0) rotate(360deg); opacity: 0; }
        }

        /* NOËL : FLÛTES ET BULLES */
        .flute-fete {
            position: absolute;
            bottom: -90px;
            font-size: 42px;
            opacity: 0;
            filter: drop-shadow(0 0 9px rgba(212,175,55,.9));
            animation: apparition-flute 9s ease-in-out forwards;
        }

        @keyframes apparition-flute {
            0% { transform: translateY(0) rotate(-8deg) scale(.7); opacity: 0; }
            20% { opacity: 1; }
            50% { transform: translateY(-45vh) rotate(8deg) scale(1); opacity: 1; }
            85% { opacity: .9; }
            100% { transform: translateY(-75vh) rotate(-5deg) scale(.85); opacity: 0; }
        }

        .bulle-flute {
            position: absolute;
            color: #E8C77A;
            font-size: 11px;
            text-shadow: 0 0 8px #D4AF37;
            animation: bulle-monte 2.5s ease-out infinite;
        }

        @keyframes bulle-monte {
            0% { transform: translateY(0) scale(.4); opacity: 0; }
            40% { opacity: 1; }
            100% { transform: translateY(-35px) scale(1.2); opacity: 0; }
        }

        /* NOUVEL AN : CONFETTIS */
        .confetti-fete {
            position: absolute;
            top: -20px;
            width: 8px;
            height: 13px;
            background: #D4AF37;
            animation: chute-confetti linear forwards;
            will-change: transform;
        }

        @keyframes chute-confetti {
            to {
                transform: translate3d(var(--derivee), 110vh, 0) rotate(900deg);
                opacity: .1;
            }
        }

        /* NOUVEL AN : FEUX D'ARTIFICE */
        .feu-artifice {
            position: absolute;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #FFE7A0;
            box-shadow:
                0 0 8px 3px #D4AF37,
                0 0 22px 8px rgba(212,175,55,.5);
            animation: explosion-feu 1.5s ease-out forwards;
        }

        @keyframes explosion-feu {
            0% { transform: scale(.1); opacity: 0; }
            15% { opacity: 1; }
            100% { transform: scale(9); opacity: 0; }
        }

        .particule-feu {
            position: absolute;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: #FFE7A0;
            box-shadow: 0 0 8px #D4AF37;
            animation: particule-explosion 1.3s ease-out forwards;
        }

        @keyframes particule-explosion {
            to {
                transform: translate(var(--x), var(--y)) scale(.1);
                opacity: 0;
            }
        }

        /* SUR MOBILE : conserver les animations souhaitées */
        @media (max-width: 768px) {
            .etoile-doree,
            .eclat-dore {
                display: none !important;
            }
        }
    `;

    document.head.appendChild(styles);

    const maintenant = new Date();
    const mois = maintenant.getMonth();
    const jour = maintenant.getDate();
    const annee = maintenant.getFullYear();
    const estMobile = window.matchMedia("(max-width: 768px)").matches;
    const mouvementReduit =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
        && !estMobile;

    let intervalleFlutes = null;
    let intervalleConfettis = null;
    let intervalleFeux = null;
    let intervalleCompteur = null;

    function creerEtoiles() {
        const symboles = ["✦", "✧", "✴"];

        for (let i = 0; i < 22; i++) {
            const etoile = document.createElement("span");
            etoile.className = "etoile-doree";
            etoile.textContent = symboles[Math.floor(Math.random() * symboles.length)];
            etoile.style.left = Math.random() * 100 + "vw";
            etoile.style.top = Math.random() * 100 + "vh";
            etoile.style.fontSize = (9 + Math.random() * 13) + "px";
            etoile.style.animationDuration = (2 + Math.random() * 3) + "s";
            etoile.style.animationDelay = Math.random() * 3 + "s";
            scene.appendChild(etoile);
        }

        for (let i = 0; i < 10; i++) {
            const eclat = document.createElement("span");
            eclat.className = "eclat-dore";
            eclat.style.left = Math.random() * 100 + "vw";
            eclat.style.top = Math.random() * 100 + "vh";
            eclat.style.animationDelay = Math.random() * 3 + "s";
            scene.appendChild(eclat);
        }
    }

    function creerFlocons() {
        const symboles = ["❄", "✦", "✧"];

        for (let i = 0; i < 35; i++) {
            const flocon = document.createElement("span");
            flocon.className = "flocon-fete";
            flocon.textContent = symboles[Math.floor(Math.random() * symboles.length)];
            flocon.style.left = Math.random() * 100 + "vw";
            flocon.style.fontSize = (10 + Math.random() * 15) + "px";
            flocon.style.animationDuration = (9 + Math.random() * 12) + "s";
            flocon.style.animationDelay = (-Math.random() * 20) + "s";
            scene.appendChild(flocon);
        }
    }

    function creerFlute() {
        if (mouvementReduit) return;

        const flute = document.createElement("span");
        flute.className = "flute-fete";
        flute.textContent = "🥂";
        flute.style.left = (10 + Math.random() * 75) + "vw";
        scene.appendChild(flute);

        for (let i = 0; i < 5; i++) {
            const bulle = document.createElement("span");
            bulle.className = "bulle-flute";
            bulle.textContent = "✧";
            bulle.style.left = (Math.random() * 55 - 20) + "px";
            bulle.style.top = (Math.random() * 35 + 5) + "px";
            bulle.style.animationDelay = Math.random() * 1.5 + "s";
            flute.appendChild(bulle);
        }

        setTimeout(() => flute.remove(), 9500);
    }

    function actualiserCompteur() {
        const cible = new Date(2027, 0, 1, 0, 0, 0);
        const difference = Math.max(0, cible.getTime() - Date.now());

        const jours = Math.floor(difference / 86400000);
        const heures = Math.floor((difference % 86400000) / 3600000);
        const minutes = Math.floor((difference % 3600000) / 60000);
        const secondes = Math.floor((difference % 60000) / 1000);

        document.getElementById("compteur-jours").textContent = String(jours).padStart(2, "0");
        document.getElementById("compteur-heures").textContent = String(heures).padStart(2, "0");
        document.getElementById("compteur-minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("compteur-secondes").textContent = String(secondes).padStart(2, "0");
    }

    function creerConfetti() {
        if (mouvementReduit) return;

        const confetti = document.createElement("span");
        confetti.className = "confetti-fete";

        const couleurs = ["#D4AF37", "#F5D98B", "#FFFFFF", "#8B1E3F", "#E8C77A"];
        confetti.style.background = couleurs[Math.floor(Math.random() * couleurs.length)];
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.setProperty("--derivee", (Math.random() * 180 - 90) + "px");
        confetti.style.animationDuration = (4 + Math.random() * 4) + "s";

        scene.appendChild(confetti);
        setTimeout(() => confetti.remove(), 8500);
    }

    function creerFeuArtifice() {
        if (mouvementReduit) return;

        const feu = document.createElement("span");
        feu.className = "feu-artifice";
        feu.style.left = (10 + Math.random() * 80) + "vw";
        feu.style.top = (12 + Math.random() * 55) + "vh";
        scene.appendChild(feu);

        for (let i = 0; i < 12; i++) {
            const particule = document.createElement("span");
            const angle = (Math.PI * 2 * i) / 12;
            const distance = 35 + Math.random() * 45;

            particule.className = "particule-feu";
            particule.style.left = "1px";
            particule.style.top = "1px";
            particule.style.setProperty("--x", Math.cos(angle) * distance + "px");
            particule.style.setProperty("--y", Math.sin(angle) * distance + "px");
            feu.appendChild(particule);
        }

        setTimeout(() => feu.remove(), 1600);
    }

    function afficherBonneAnnee() {
        if (!compte) return;

        compte.hidden = false;
        titre.textContent = "Une année d'exception";
        if (chiffres) chiffres.style.display = "none";
        message.textContent = "À l'image des plus grands crus, que 2027 révèle ses plus belles notes, ses plus belles émotions et ses plus beaux instants. Bonne année 2027 !";
    }

    // ============================================
    // SÉLECTION AUTOMATIQUE DE L'AMBIANCE
    // ============================================

    if (mois === 11 && jour >= 1 && jour <= 25) {
        // NOËL
        creerEtoiles();
        if (!mouvementReduit) {
            creerFlocons();
            [0, 1200, 2400].forEach(delai => setTimeout(creerFlute, delai));
            intervalleFlutes = setInterval(creerFlute, 4500);
        }

        console.log("Le Prestige : ambiance de Noël activée.");

    } else if (mois === 11 && jour >= 26 && jour <= 31) {
        // NOUVEL AN
        creerEtoiles();

        if (compte) {
            compte.hidden = false;
            if (chiffres) chiffres.style.display = "grid";
            titre.textContent = "Célébrons ensemble la nouvelle année";
            message.textContent = "L’excellence se célèbre.";
            actualiserCompteur();
            intervalleCompteur = setInterval(actualiserCompteur, 1000);
        }

        if (!mouvementReduit) {
            intervalleConfettis = setInterval(creerConfetti, 180);
            intervalleFeux = setInterval(creerFeuArtifice, 1800);
        }

        console.log("Le Prestige : compte à rebours du Nouvel An activé.");

    } else if (mois === 0 && jour >= 1 && jour <= 31 && annee === 2027) {
        // VŒUX DE BONNE ANNÉE — TOUT LE MOIS DE JANVIER
        afficherBonneAnnee();
        creerEtoiles();

        if (!mouvementReduit && jour <= 3) {
            // Animations spectaculaires du 1er au 3 janvier
            intervalleConfettis = setInterval(creerConfetti, 120);
            intervalleFeux = setInterval(creerFeuArtifice, 1100);
        }

        console.log("Le Prestige vous souhaite une excellente année 2027.");

    } else {
        // LE RESTE DE L'ANNÉE : AMBIANCE NORMALE
        scene.remove();
        if (compte) compte.hidden = true;
        if (intervalleFlutes) clearInterval(intervalleFlutes);
        if (intervalleConfettis) clearInterval(intervalleConfettis);
        if (intervalleFeux) clearInterval(intervalleFeux);
        if (intervalleCompteur) clearInterval(intervalleCompteur);

        console.log("Le Prestige : ambiance normale.");
    }
})();

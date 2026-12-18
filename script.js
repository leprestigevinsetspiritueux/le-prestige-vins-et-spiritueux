//====================================================
// LE PRESTIGE V3
// Script officiel
//====================================================

"use strict";

//====================================================
// VARIABLES
//====================================================

let panier = JSON.parse(localStorage.getItem("panier")) || [];

const listePanier = document.getElementById("liste-panier");
const totalPanier = document.getElementById("total");
const nombrePanier = document.getElementById("nombre-panier");
const overlayPanier = document.getElementById("overlay-panier");
const panierLateral = document.getElementById("panier-lateral");

//====================================================
// SAUVEGARDE
//====================================================

function sauvegarderPanier(){

    localStorage.setItem(
        "panier",
        JSON.stringify(panier)
    );

}

//====================================================
// OUVRIR PANIER
//====================================================

function ouvrirPanier(){

    const panierLateral = document.getElementById("panier-lateral");
    const overlayPanier = document.getElementById("overlay-panier");

    if(!panierLateral || !overlayPanier){
        console.error("Panier ou overlay introuvable.");
        return;
    }

    panierLateral.classList.add("ouvert");
    overlayPanier.style.display = "block";

}
//====================================================
// FERMER PANIER
//====================================================

function fermerPanier(){

    panierLateral.classList.remove("ouvert");

    overlayPanier.style.display = "none";

}

//====================================================
// AJOUTER UN PRODUIT AU PANIER
//====================================================

function ajouterPanier(nom, prix){

    const produit = panier.find(item => item.nom === nom);

    if(produit){

        produit.quantite++;

    }else{

        panier.push({

            nom: nom,
            prix: prix,
            quantite: 1

        });

    }

    sauvegarderPanier();

    afficherPanier();

    afficherNotification(produit.nom);

}

//====================================================
// AFFICHER LE PANIER
//====================================================

function afficherPanier(){

    listePanier.innerHTML = "";

    let total = 0;

    let nombre = 0;

    if(panier.length === 0){

        listePanier.innerHTML = `
        <div class="ligne-panier panier-vide">
        <div class="infos-panier">
        <strong>Votre panier est vide</strong>
        <span>Ajoutez un produit pour commencer votre commande.</span>
    </div>
</div>
`;
    }

    panier.forEach((produit,index)=>{

        total += produit.prix * produit.quantite;

        nombre += produit.quantite;

        listePanier.innerHTML += `

<div class="ligne-panier">

<div class="infos-panier">

<strong>${produit.nom}</strong>

<br>

${produit.prix.toLocaleString()} FCFA

</div>

<div class="actions-panier">

<button onclick="modifierQuantite(${index},-1)">

−

</button>

<span>

${produit.quantite}

</span>

<button onclick="modifierQuantite(${index},1)">

+

</button>

<button onclick="supprimerProduit(${index})">

🗑️

</button>

</div>

</div>

`;

    });

    totalPanier.textContent = total.toLocaleString();

    nombrePanier.textContent = nombre;

}

//====================================================
// MODIFIER LA QUANTITÉ
//====================================================

function modifierQuantite(index, variation){

    panier[index].quantite += variation;

    if(panier[index].quantite <= 0){

        panier.splice(index,1);

    }

    sauvegarderPanier();

    afficherPanier();

}

//====================================================
// SUPPRIMER UN PRODUIT
//====================================================

function supprimerProduit(index){

    if(confirm("Supprimer ce produit du panier ?")){

        panier.splice(index,1);

        sauvegarderPanier();

        afficherPanier();

    }

}

//====================================================
// VIDER LE PANIER
//====================================================

function viderPanier(){

    if(panier.length===0){

        return;

    }

    if(confirm("Voulez-vous vraiment vider votre panier ?")){

        panier=[];

        sauvegarderPanier();

        afficherPanier();

    }

}

//====================================================
// NOTIFICATION
//====================================================

function afficherNotification(nomProduit){

    const notification =
        document.getElementById("notification-panier");

    if(!notification){
        return;
    }

    notification.innerHTML = `
        <strong>${nomProduit}</strong><br>
        🍷 Cette bouteille rejoint désormais votre cave.
    `;

    notification.classList.add("active");

    setTimeout(function(){

        notification.classList.remove("active");

    },2200);
}

//====================================================
// COMMANDER SUR WHATSAPP
//====================================================

function commanderWhatsApp(){

    if(panier.length===0){

        alert("Votre panier est vide.");

        return;

    }

    let message =
`🛒 Bonjour Le Prestige Vins et Spiritueux,

Je souhaite commander :

`;

    let total = 0;

    panier.forEach((produit)=>{

        const sousTotal =
            produit.prix * produit.quantite;

        total += sousTotal;

        message +=

`🍷 ${produit.nom}

Quantité : ${produit.quantite}

Prix : ${produit.prix.toLocaleString()} FCFA

Sous-total : ${sousTotal.toLocaleString()} FCFA

--------------------------

`;

    });

    message +=

`💰 TOTAL : ${total.toLocaleString()} FCFA

Merci de confirmer ma commande.`;

window.open(
    "https://wa.me/2290197592841?text=" +
    encodeURIComponent(message),
    "_blank"
);

setTimeout(() => {

    document
        .getElementById("confirmation-commande")
        .classList.add("active");

}, 500);

}

//====================================================
// RECHERCHE DES PRODUITS
//====================================================

function rechercherProduit(){

    const recherche =
        document.getElementById("recherche")
        .value
        .toLowerCase()
        .trim();

    const cartes =
        document.querySelectorAll("#catalogue .carte");

    const suggestions =
        document.getElementById("suggestions");

    const resultat =
        document.getElementById("nb-resultats");

    suggestions.innerHTML="";

    let compteur=0;

    cartes.forEach(carte=>{

        const titre =
            carte.querySelector("h3")
            .textContent
            .toLowerCase();

        if(recherche===""){

            carte.style.display="";

            return;

        }

        if(titre.includes(recherche)){

            carte.style.display="";

            compteur++;

            const proposition=document.createElement("div");

            proposition.textContent=
                carte.querySelector("h3").textContent;

            proposition.onclick=function(){

                document.getElementById("recherche").value=
                    this.textContent;

                suggestions.innerHTML="";

                rechercherProduit();

                carte.scrollIntoView({

                    behavior:"smooth",

                    block:"center"

                });

            };

            suggestions.appendChild(proposition);

        }

        else{

            carte.style.display="none";

        }

    });

    if(recherche===""){

        resultat.textContent="";

    }

    else{

        resultat.textContent=
        compteur+" produit(s) trouvé(s)";

    }

}

//====================================================
// EFFACER LA RECHERCHE
//====================================================

function viderRecherche(){

    document.getElementById("recherche").value="";

    document.getElementById("suggestions").innerHTML="";

    document.getElementById("nb-resultats").textContent="";

    document
        .querySelectorAll("#catalogue .carte")
        .forEach(carte=>{

            carte.style.display="";

        });

}

//====================================================
// FERMER LES SUGGESTIONS
//====================================================

document.addEventListener("click",function(e){

    if(!e.target.closest(".recherche")){

        document.getElementById("suggestions").innerHTML="";

    }

});

//====================================================
// FILTRER LES CATÉGORIES
//====================================================

function filtrerCategorie(categorie){

afficherMessageCategorie(categorie);

function afficherMessageCategorie(categorie){

    const zone = document.getElementById("message-categorie");

    if(!zone) return;

    const messages = {

        "tous":"✦ Découvrez l'ensemble de notre cave.",

        "whisky":"✦ La Maison vous ouvre sa cave des Whiskies.",

        "rouge":"✦ Les plus beaux terroirs rouges vous accueillent.",

        "blanc-sec":"✦ La fraîcheur et l'élégance de notre cave.",

        "blanc-moelleux":"✦ Une sélection aux notes délicatement gourmandes.",

        "rose":"✦ L'esprit de l'été dans notre cave.",

        "champagne":"✦ La Maison vous ouvre sa cave des Champagnes.",

        "sans-alcool":"✦ Le plaisir de la dégustation sans compromis.",

       "coffret":"✦ La Maison vous ouvre son écrin de cadeaux.",

    };

    zone.innerHTML = messages[categorie] || "";

    zone.classList.add("visible");

    setTimeout(function(){

        zone.classList.remove("visible");

    },1800);

}

    const cartes =
        document.querySelectorAll("#catalogue .carte");

    const recherche =
        document.getElementById("recherche");

    const suggestions =
        document.getElementById("suggestions");

    const resultat =
        document.getElementById("nb-resultats");

    recherche.value = "";

    suggestions.innerHTML = "";

    resultat.textContent = "";

    let compteur = 0;

    cartes.forEach(carte=>{

        if(categorie==="tous"){

            carte.style.display="";

            compteur++;

        }

        else if(carte.classList.contains(categorie)){

            carte.style.display="";

            compteur++;

        }

        else{

            carte.style.display="none";

        }

    });

    if(categorie!=="tous"){

        resultat.textContent =
        compteur + " produit(s) dans cette catégorie";

    }

}

//====================================================
// AFFICHER TOUS LES PRODUITS
//====================================================

function afficherTousProduits(){

    document
    .querySelectorAll("#catalogue .carte")
    .forEach(carte=>{

        carte.style.display="";

    });

    document.getElementById("nb-resultats").textContent="";

}

//====================================================
// RACCOURCI CLAVIER
//====================================================

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        viderRecherche();

        afficherTousProduits();

    }

});

//====================================================
// AVIS WHATSAPP
//====================================================

const commentaire = document.getElementById("commentaire-client");

if (commentaire) {

    commentaire.addEventListener("keydown", function(e){

        if(e.ctrlKey && e.key==="Enter"){

            envoyerAvisWhatsApp();

        }

    });

}
//====================================================
// RETOUR EN HAUT
//====================================================

function retourHaut(){

    afficherMessageRetour();

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

window.addEventListener("scroll",function(){

    const bouton =
        document.getElementById("retour-haut");

    if(!bouton){

        return;

    }

    if(window.scrollY>400){

        bouton.style.display="flex";

    }

    else{

        bouton.style.display="none";

    }

});

//====================================================
// FERMER LE PANIER AVEC ÉCHAP
//====================================================

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        fermerPanier();

    }

});

//====================================================
// FERMER EN CLIQUANT SUR L'OVERLAY
//====================================================

const overlay =
document.getElementById("overlay-panier");

if(overlay){

    overlay.addEventListener("click",fermerPanier);

}

//====================================================
// INITIALISATION DU SITE
//====================================================

document.addEventListener("DOMContentLoaded",function(){

    // Restaurer le panier
    afficherPanier();

    // Masquer le bouton Retour en haut
    const boutonRetour =
        document.getElementById("retour-haut");

    if(boutonRetour){

        boutonRetour.style.display="none";

    }

    // Initialiser le compteur de résultats
    const resultat =
        document.getElementById("nb-resultats");

    if(resultat){

        resultat.textContent="";

    }

    // Initialiser les suggestions
    const suggestions =
        document.getElementById("suggestions");

    if(suggestions){

        suggestions.innerHTML="";

    }

});

//====================================================
// MISE À JOUR AUTOMATIQUE DU PANIER
//====================================================

window.addEventListener("storage",function(){

    panier =
        JSON.parse(localStorage.getItem("panier")) || [];

    afficherPanier();

});

//====================================================
// RACCOURCI CLAVIER
//====================================================

document.addEventListener("keydown",function(e){

    if(e.key==="Enter"){

        const recherche =
            document.getElementById("recherche");

        if(document.activeElement===recherche){

            rechercherProduit();

        }

    }

});

//====================================================
// PROTECTION CONTRE LES ERREURS
//====================================================

window.onerror=function(message,source,line){

    console.log(

        "Erreur JavaScript :",

        message,

        "Ligne :",

        line

    );

};

function verifierElements(){

    const ids = [

        "panier-lateral",
        "liste-panier",
        "total",
        "nombre-panier",
        "overlay-panier",
        "recherche",
        "suggestions",
        "notification-panier",
        "retour-haut"

    ];

    ids.forEach(id=>{

        if(!document.getElementById(id)){

            console.warn("Élément introuvable :",id);

        }

    });

}

//====================================================
// FERMER LES SUGGESTIONS
//====================================================

document.addEventListener("click",function(e){

    const recherche=document.querySelector(".recherche");

    if(!recherche){

        return;

    }

    if(!recherche.contains(e.target)){

        const suggestions=
        document.getElementById("suggestions");

        if(suggestions){

            suggestions.innerHTML="";

        }

    }

});

//====================================================
// INITIALISATION FINALE
//====================================================

document.addEventListener("DOMContentLoaded",function(){

    verifierElements();

    afficherPanier();

});

//=====================================
// CONFIRMATION APRÈS COMMANDE
//=====================================

const popupConfirmation =
    document.getElementById("confirmation-commande");

const boutonVider =
    document.getElementById("vider-panier-confirmation");

const boutonGarder =
    document.getElementById("garder-panier-confirmation");

if(boutonVider){

   boutonVider.addEventListener("click",function(){

    popupConfirmation.querySelector(".confirmation-box").innerHTML=`

        <div class="confirmation-fin">

            <div class="confirmation-check">✅</div>

            <h2>Merci pour votre confiance !</h2>

            <p>

                Votre commande est en cours de traitement.

                <br><br>

                Notre équipe vous répondra très prochainement sur WhatsApp.

            </p>

        </div>

    `;

    panier=[];

    sauvegarderPanier();

    afficherPanier();

    setTimeout(function(){

        popupConfirmation.classList.remove("active");

        fermerPanier();

    },2200);

});
}

if(boutonGarder){

    boutonGarder.addEventListener("click",function(){

        popupConfirmation.classList.remove("active");

        fermerPanier();

    });

}

// =====================================
// CITATIONS ANIMÉES
// =====================================

const citations = [

"🍷 « Chaque bouteille raconte une histoire. »",

"🥂 « Les grands moments méritent les grandes bouteilles. »",

"🍇 « Le prestige commence par le choix. »",

"✨ « L'élégance se savoure autant qu'elle se voit. »",

"🥃 « Un grand spiritueux révèle son caractère. »",

"🚚 Livraison rapide à Cotonou et partout au Bénin.",

"💳 Paiement sécurisé par Mobile Money.",

"🎁 Des vins et spiritueux soigneusement sélectionnés.",

"🍾 Offrez plus qu'une bouteille, offrez une émotion."

];

const citation1 = document.getElementById("citation1");
const citation2 = document.getElementById("citation2");

let activeCitation = citation1;
let inactiveCitation = citation2;

let indexCitation = 0;

function afficherCitation(){

    inactiveCitation.innerHTML = citations[indexCitation];

    inactiveCitation.classList.add("active");

    activeCitation.classList.remove("active");

    const temp = activeCitation;

    activeCitation = inactiveCitation;

    inactiveCitation = temp;

    indexCitation++;

    if(indexCitation >= citations.length){

        indexCitation = 0;

    }

}

afficherCitation();

setInterval(afficherCitation,6000);

//=====================================
// OUVERTURE DE LA CAVE
//=====================================


//=====================================
// PREMIÈRE VISITE
//=====================================

window.addEventListener("load", function () {

    setTimeout(function () {

        document
            .getElementById("ecran-ouverture")
            .classList.add("cache");

    }, 1800);

});

window.addEventListener("load", function(){

    if(localStorage.getItem("premiere-visite")){

        return;

    }

    setTimeout(function(){

        const bienvenue = document.getElementById("bienvenue-maison");

        bienvenue.classList.add("visible");

        setTimeout(function(){

            bienvenue.classList.remove("visible");

            localStorage.setItem("premiere-visite","oui");

        },3000);

    },1900);

});

function afficherMessageRetour(){

    const message = document.getElementById("message-retour");

    message.classList.add("visible");

    setTimeout(function(){

        message.classList.remove("visible");

    },1200);

}

// ===== MENU HAMBURGER MOBILE LE PRESTIGE =====
(function () {
    function initialiserMenuMobile() {
        const bouton = document.getElementById("bouton-menu-mobile");
        const menu = document.getElementById("menu");

        if (!bouton || !menu || bouton.dataset.menuInitialise === "oui") return;

        bouton.dataset.menuInitialise = "oui";

        bouton.addEventListener("click", function () {
            const ouvert = menu.classList.toggle("menu-ouvert");

            bouton.setAttribute("aria-expanded", String(ouvert));
            bouton.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
            bouton.textContent = "☰";
        });

        menu.querySelectorAll('a[href^="#"]').forEach(function (lien) {
            lien.addEventListener("click", function () {
                menu.classList.remove("menu-ouvert");
                bouton.setAttribute("aria-expanded", "false");
                bouton.setAttribute("aria-label", "Ouvrir le menu");
                bouton.textContent = "☰";
            });
        });

        document.addEventListener("pointerdown", function (event) {

            if (!window.matchMedia("(max-width: 768px)").matches) return;
            if (!menu.classList.contains("menu-ouvert")) return;
            if (menu.contains(event.target) || bouton.contains(event.target)) return;

            menu.classList.remove("menu-ouvert");
            bouton.setAttribute("aria-expanded", "false");
            bouton.setAttribute("aria-label", "Ouvrir le menu");
            bouton.textContent = "☰";
        }, true);

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                menu.classList.remove("menu-ouvert");
                bouton.setAttribute("aria-expanded", "false");
                bouton.setAttribute("aria-label", "Ouvrir le menu");
                bouton.textContent = "☰";
            }
        });

        console.log("Menu mobile initialisé.");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialiserMenuMobile, { once: true });
    } else {
        initialiserMenuMobile();
    }
})();

// =====================================================
// PARTAGE DES PRODUITS - LE PRESTIGE
// =====================================================

(function () {
    function creerLienProduit(carte, nom) {
        const slug = nom
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        const id = "produit-" + slug;

        carte.id = carte.id || id;

        return window.location.origin +
            window.location.pathname +
            "#" + carte.id;
    }

    async function copierLien(lien, bouton) {
        try {
            await navigator.clipboard.writeText(lien);
        } catch (erreur) {
            const zone = document.createElement("textarea");
            zone.value = lien;
            document.body.appendChild(zone);
            zone.select();
            document.execCommand("copy");
            zone.remove();
        }

        const texteInitial = bouton.textContent;
        bouton.textContent = "✓ Lien copié";
        setTimeout(function () {
            bouton.textContent = texteInitial;
        }, 2000);
    }

    function initialiserPartageProduits() {
        const produits = document.querySelectorAll(
            "#catalogue .produits .carte"
        );

        produits.forEach(function (carte) {
            if (carte.dataset.partageInitialise === "oui") return;

            const nomElement = carte.querySelector(".contenu h3");
            const prixElement = carte.querySelector(".prix strong");
            const actions = carte.querySelector(".actions");

            if (!nomElement || !actions) return;

            carte.dataset.partageInitialise = "oui";

            const nom = nomElement.textContent.trim();
            const prix = prixElement ? prixElement.textContent.trim() : "";
            const lien = creerLienProduit(carte, nom);
            const message = "Découvrez " + nom +
                (prix ? " au prix de " + prix : "") +
                " chez Le Prestige Vins et Spiritueux : " + lien;

            const bouton = document.createElement("button");
            bouton.type = "button";
            bouton.className = "btn-partager-produit";
            bouton.textContent = "↗ Partager";
            bouton.setAttribute("aria-label", "Partager " + nom);
            bouton.setAttribute("aria-expanded", "false");

            const choix = document.createElement("div");
            choix.className = "menu-partage-produit";
            choix.hidden = true;

            const whatsapp = document.createElement("button");
            whatsapp.type = "button";
            whatsapp.textContent = "WhatsApp";
            whatsapp.addEventListener("click", function () {
                window.open(
                    "https://wa.me/?text=" + encodeURIComponent(message),
                    "_blank",
                    "noopener"
                );
                choix.hidden = true;
                bouton.setAttribute("aria-expanded", "false");
            });

            const copier = document.createElement("button");
            copier.type = "button";
            copier.textContent = "Copier le lien";
            copier.addEventListener("click", async function () {
                await copierLien(lien, copier);
            });

            const natif = document.createElement("button");
            natif.type = "button";
            natif.textContent = "Autres partages";
            natif.addEventListener("click", async function () {
                if (navigator.share) {
                    try {
                        await navigator.share({
                            title: nom,
                            text: message,
                            url: lien
                        });
                        choix.hidden = true;
                        bouton.setAttribute("aria-expanded", "false");
                    } catch (erreur) {
                        if (erreur.name !== "AbortError") {
                            console.error("Partage impossible :", erreur);
                        }
                    }
                } else {
                    await copierLien(lien, natif);
                }
            });

            choix.append(whatsapp, copier, natif);
            actions.append(bouton, choix);

            bouton.addEventListener("click", function () {
                const etaitOuvert = !choix.hidden;

                document.querySelectorAll(".menu-partage-produit").forEach(function (menu) {
                    menu.hidden = true;
                });
                document.querySelectorAll(".btn-partager-produit").forEach(function (b) {
                    b.setAttribute("aria-expanded", "false");
                });

                choix.hidden = etaitOuvert;
                bouton.setAttribute("aria-expanded", String(!etaitOuvert));
            });
        });

        console.log("Partage des produits initialisé.");
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialiserPartageProduits,
            { once: true }
        );
    } else {
        initialiserPartageProduits();
    }
})();

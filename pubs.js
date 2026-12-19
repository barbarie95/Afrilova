/* =====================================================
   AFRILOVA - Publicités (comptes gratuits seulement)
   Fichier : pubs.js, utilisé par index.html et explorer.html
   ===================================================== */

// Renseigne ces deux valeurs une fois ton compte Google AdSense validé.
// Tant qu'elles sont vides, une carte « Passe Premium » s'affiche à la place.
const ADSENSE_CLIENT = "";   // exemple : "ca-pub-1234567890123456"
const ADSENSE_SLOT = "";     // exemple : "1234567890"

// Une carte publicitaire tous les 4 profils
const PUB_TOUS_LES = 4;

let adsenseCharge = false;

function pubEchapper(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, function (m) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m];
  });
}

// Charge le script AdSense une seule fois
function chargerAdsense() {
  if (adsenseCharge || !ADSENSE_CLIENT) return;
  adsenseCharge = true;

  const sc = document.createElement("script");
  sc.async = true;
  sc.crossOrigin = "anonymous";
  sc.src =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
    encodeURIComponent(ADSENSE_CLIENT);
  document.head.appendChild(sc);
}

// Une carte publicitaire (classeCarte : "card" sur l'accueil, "profile-card" sur Explorer)
function carteAnnonce(classeCarte) {
  if (ADSENSE_CLIENT && ADSENSE_SLOT) {
    return (
      '<article class="' + classeCarte + ' pub"><div class="pub-label">Publicité</div>' +
      '<ins class="adsbygoogle" style="display:block" data-ad-client="' +
      pubEchapper(ADSENSE_CLIENT) + '" data-ad-slot="' + pubEchapper(ADSENSE_SLOT) +
      '" data-ad-format="auto" data-full-width-responsive="true"></ins></article>'
    );
  }

  return (
    '<article class="' + classeCarte + ' pub"><div class="pub-maison">' +
    "<h3>✨ Profite d'Afrilova sans publicité</h3>" +
    "<p>Avec Premium : aucune pub, aide à la discussion, demandes prioritaires et analyse de compatibilité.</p>" +
    '<a href="profil.html">Découvrir Premium</a></div></article>'
  );
}

// Assemble les cartes de profils et glisse une pub toutes les PUB_TOUS_LES cartes
// (aucune pub pour les membres Premium)
function melangerPublicites(cartes, premium, classeCarte) {
  return cartes
    .map(function (html, i) {
      const pub =
        !premium && (i + 1) % PUB_TOUS_LES === 0 && i < cartes.length - 1
          ? carteAnnonce(classeCarte)
          : "";
      return html + pub;
    })
    .join("");
}

// À appeler après l'affichage : lance les annonces AdSense présentes dans le conteneur
function activerPublicites(conteneurId) {
  if (!ADSENSE_CLIENT || !ADSENSE_SLOT) return;

  chargerAdsense();

  const zone = document.getElementById(conteneurId);
  if (!zone) return;

  zone.querySelectorAll("ins.adsbygoogle:not([data-ad-status])").forEach(function () {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.log(e);
    }
  });
}

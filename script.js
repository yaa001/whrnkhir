const monTexteOriginal = "ouvre une lettre brk🙄";
const jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

const mesMessages = {
    "Lundi": "nhbk ya 140kg ur the best i made this for u and i want u forever",
    "Mardi": "mwah i like klch fik ton coté insane w also ki tchki tani",
    "Mercredi": "marry me w ndiro food tour kolyom ",
    "Jeudi": "tell me how to be better bc i want the best meak",
    "Vendredi": "ki ndarbo i want to feed u w ngolk dsl ",
    "Samedi": "can u be happy forever w ndiro gae wsh thbi",
    "Dimanche": "ik its not too much mais fr nhbk ur my gem mwah mwah"
};

const zone = document.getElementById('zone-lettres');
const infoCentre = document.getElementById('message-info');

// Détection du jour (0=Dimanche, donc on ajuste pour Lundi=0)
let aujourdhuiIndex = new Date().getDay(); 
aujourdhuiIndex = (aujourdhuiIndex === 0) ? 6 : aujourdhuiIndex - 1; 

const positions = [
    { x: 0,    y: -380 }, { x: 330,  y: -240 }, { x: 450,  y: 100  },
    { x: 240,  y: 380  }, { x: -240, y: 380  }, { x: -450, y: 100  }, { x: -330, y: -240 }
];

jours.forEach((nom, i) => {
// TES 7 MESSAGES D'ATTENTE UNIQUES (un pour chaque jour)
const messagesAttente = [
    "mch lyom ya jew",      // Index 0 (Lundi)
    "mch lyom again",    // Index 1 (Mardi)
    "tu degage haya",      // Index 2 (Mercredi)
    "raki ghaya ?",   // Index 3 (Jeudi)
    "nbousk mwah",               // Index 4 (Vendredi)
    "ya 140kg",          // Index 5 (Samedi)
    "jew w sans patience" // Index 6 (Dimanche)
];

jours.forEach((nom, i) => {
    const el = document.createElement('div');
    el.innerText = nom;
    const estAuj = (i === aujourdhuiIndex);
    const pos = positions[i];

    const offsetW = estAuj ? 85 : 60;
    const offsetH = estAuj ? 77 : 55;

    el.style.left = `calc(50% + ${pos.x}px - ${offsetW}px)`;
    el.style.top = `calc(50% + ${pos.y}px - ${offsetH}px)`;

    if (estAuj) {
        el.className = 'enveloppe lettre-active';
        el.onclick = () => {
            // Ici tu peux remettre ton texte original personnalisé
            infoCentre.innerText = "ouvre une lettre brk 🙄"; 
            ouvrirLettre(nom);
        };
    } else {
        el.className = 'enveloppe';
        el.onclick = () => {
            // On utilise l'index "i" directement pour avoir le message du jour précis
            infoCentre.innerText = messagesAttente[i];
            infoCentre.style.color = "var(--border-color)";
        };
    }
    zone.appendChild(el);
});
});

function ouvrirLettre(jour) {
    document.getElementById('contenu-message').innerText = mesMessages[jour];
    document.getElementById('rideau').style.display = 'flex';
}

function fermerLettre() {
    document.getElementById('rideau').style.display = 'none';
}
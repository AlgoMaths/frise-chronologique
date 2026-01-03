// Mettre à jour l'année automatiquement
document.getElementById('copyrightYear').textContent = new Date().getFullYear();

// --- DONNÉES ---
const timelineData = [
    { 
        year: "830", 
        title: "Naissance de l'Algorithme", 
        actor: "Al-Khwarizmi", 
        description: "Le mathématicien Al-Khwarizmi publie ses travaux sur la résolution d'équations. Son nom donnera le terme \"algorithme\", désignant une méthode de calcul systématique.",
        image: "images/al-khwarizmi.png" 
    },
    { 
        year: "1642", 
        title: "La Pascaline", 
        actor: "Blaise Pascal", 
        description: "Blaise Pascal conçoit cette machine mécanique capable d'effectuer des additions et soustractions pour aider son père.",
        image: "images/pascaline.png"
    },
    { 
        year: "1801", 
        title: "Métier Jacquard", 
        actor: "Joseph-Marie Jacquard", 
        description: "Joseph-Marie Jacquard invente la programmation par cartes perforées pour les métiers à tisser. Le motif est le \"programme\".",
        image: "images/jacquard.png"
    },
    { 
        year: "1834", 
        title: "Machine Analytique", 
        actor: "Charles Babbage", 
        description: "Charles Babbage imagine l'ancêtre de l'ordinateur : une machine programmable avec mémoire et unité de calcul.",
        image: "images/charles-babbage.png"
    },
    { 
        year: "1842", 
        title: "Premier Programme", 
        actor: "Ada Lovelace", 
        description: "Ada Lovelace écrit le premier algorithme pour la machine de Babbage (calcul des nombres de Bernoulli). Elle est la première programmeuse de l'histoire.",
        image: "images/ada-lovelace.png"
    },
    { 
        year: "1850", 
        title: "Algèbre de Boole", 
        actor: "George Boole", 
        description: "George Boole crée l'algèbre binaire (0 et 1), fondement de la logique électronique et informatique.",
        image: "images/george-boole.png"
    },
    { 
        year: "1905", 
        title: "Tubes à vide (Diode/Triode)", 
        actor: "Flemming & De Forest", 
        description: "Invention de la diode (Flemming) puis de la triode (De Forest), composants électroniques permettant les premiers calculateurs.",
        image: "images/diode-triode.png"
    },
    { 
        year: "1936", 
        title: "Machine de Turing", 
        actor: "Alan Turing", 
        description: "Alan Turing conceptualise la \"machine universelle\", définissant mathématiquement ce qu'est un ordinateur et un calcul.",
        image: "images/alan-turing.png"
    },
    { 
        year: "1943", 
        title: "Neurone Formel", 
        actor: "McCulloch et Pitts", 
        description: "McCulloch et Pitts modélisent le premier neurone artificiel, inspiré de la biologie, base des réseaux de neurones actuels.",
        image: "images/neurone-formel.png"
    },
    { 
        year: "1946", 
        title: "ENIAC", 
        actor: "Mauchly et Eckert", 
        description: "Premier ordinateur entièrement électronique (Mauchly et Eckert).",
        image: "images/eniac.png"
    },
    { 
        year: "1945", 
        title: "Architecture von Neumann", 
        actor: "John von Neumann", 
        description: "John von Neumann définit l'architecture standard : mémoire unique pour les données et le programme.",
        image: "images/von-neumann.png"
    },
    { 
        year: "1947", 
        title: "Le Transistor", 
        actor: "Bardeen, Shockley, Brattain", 
        description: "Invention du transistor (Bardeen, Shockley, Brattain). Il remplace les tubes à vide, permettant la miniaturisation.",
        image: "images/transistor.png"
    },
    { 
        year: "1950", 
        title: "Test de Turing", 
        actor: "Alan Turing", 
        description: "Alan Turing propose un test pour évaluer la capacité d'une machine à imiter la conversation humaine.",
        image: "images/machine-turing.png"
    },
    { 
        year: "1954", 
        title: "Fortran", 
        actor: "John Backus (IBM)", 
        description: "Premier langage de programmation de haut niveau (John Backus/IBM).",
        image: "images/fortran.png"
    },
    { 
        year: "1959", 
        title: "Cobol", 
        actor: "Grace Hopper", 
        description: "Langage orienté gestion, inspiré des travaux de Grace Hopper (pionnière des compilateurs).",
        image: "images/cobol.png"
    },
    { 
        year: "1956", 
        title: "Conférence de Dartmouth", 
        actor: "McCarthy, Minsky", 
        description: "Naissance officielle du terme \"Intelligence Artificielle\" (McCarthy, Minsky).",
        image: "images/dartmouth.png"
    },
    { 
        year: "1969", 
        title: "ARPANET", 
        actor: "ARPA", 
        description: "Création du premier réseau à transfert de paquets, l'ancêtre d'Internet.",
        image: "images/arpanet.png"
    },
    { 
        year: "1971", 
        title: "Microprocesseur", 
        actor: "Intel", 
        description: "Intel commercialise le 4004. Tout le processeur tient sur une seule puce.",
        image: "images/intel-4004.png"
    },
    { 
        year: "1972", 
        title: "Langage C", 
        actor: "Thompson et Ritchie", 
        description: "Créé par Thompson et Ritchie pour développer le système UNIX.",
        image: "images/langage_c.png"
    },
    { 
        year: "1989", 
        title: "Le Web", 
        actor: "Tim Berners-Lee", 
        description: "Tim Berners-Lee invente le World Wide Web au CERN.",
        image: "images/web.png"
    },
    { 
        year: "1991", 
        title: "Python", 
        actor: "Guido von Rossum", 
        description: "Guido von Rossum crée ce langage qui deviendra incontournable en science des données et en IA.",
        image: "images/python.png"
    },
    { 
        year: "1995", 
        title: "Javascript", 
        actor: "Brendan Eich", 
        description: "Brendan Eich crée le langage qui rendra les pages web dynamiques.",
        image: "images/brendan-eich.png"
    },
    { 
        year: "1997", 
        title: "Deep Blue", 
        actor: "IBM", 
        description: "L'IA d'IBM bat le champion du monde d'échecs Garry Kasparov par la force de calcul brute.",
        image: "images/deep-blue.png"
    },
    { 
        year: "1998", 
        title: "Google", 
        actor: "Page & Brin", 
        description: "Lancement du moteur de recherche basé sur l'algorithme PageRank.",
        image: "images/google.png"
    },
    { 
        year: "2012", 
        title: "AlexNet", 
        actor: "Recherche IA", 
        description: "Le réseau de neurones \"AlexNet\" révolutionne la reconnaissance d'images. Début de l'ère moderne de l'IA (apprentissage profond).",
        image: "images/alexnet.png"
    },
    { 
        year: "2016", 
        title: "AlphaGo", 
        actor: "DeepMind", 
        description: "L'IA de DeepMind bat le champion du monde de Go, prouvant que l'IA peut \"apprendre\" des stratégies complexes.",
        image: "images/alphago.png"
    },
    { 
        year: "2017", 
        title: "Architecture Transformer", 
        actor: "Google", 
        description: "Publication de \"Attention is All You Need\" (Google). Cette architecture permet la création des grands modèles de langage (LLM).",
        image: "images/transformer.png"
    },
    { 
        year: "2022", 
        title: "Lancement de ChatGPT", 
        actor: "OpenAI", 
        description: "L'IA devient capable de générer du texte et des images de haute qualité pour le grand public.",
        image: "images/chatgpt.png"
    }
];

// --- ÉTAT ---
let currentSort = 'asc';
let currentSearch = '';

// --- ÉLÉMENTS DOM ---
const mainContainer = document.getElementById('mainContainer');
const searchInput = document.getElementById('searchInput');
const sortBtn = document.getElementById('sortBtn');
const sortIcon = document.getElementById('sortIcon');

// --- UTILITAIRES ---
// Génère une URL d'image dynamique style comics
const getComicImageUrl = (title) => {
    const text = encodeURIComponent(title);
    return `https://placehold.co/600x350/ffde00/000000?text=${text}&font=roboto`;
};

// Parse l'année pour le tri (gère les dates approximatives)
const parseYear = (yearStr) => {
    return parseInt(yearStr.replace(/[^0-9]/g, ''), 10);
};

// --- FONCTION DE RENDU ---
const render = () => {
    // 1. Filtrage
    let filtered = timelineData.filter(item => 
        item.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
        item.actor.toLowerCase().includes(currentSearch.toLowerCase()) ||
        item.year.includes(currentSearch) ||
        item.description.toLowerCase().includes(currentSearch.toLowerCase())
    );

    // 2. Tri
    filtered.sort((a, b) => {
        const yearA = parseYear(a.year);
        const yearB = parseYear(b.year);
        return currentSort === 'asc' ? yearA - yearB : yearB - yearA;
    });

    // Mise à jour de l'icône de tri
    sortIcon.setAttribute('data-lucide', currentSort === 'asc' ? 'arrow-down' : 'arrow-up');

    // 3. Génération HTML
    if (filtered.length === 0) {
        mainContainer.innerHTML = `
            <div class="text-center py-20">
                <div class="inline-block bg-white p-6 rounded-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-6">
                    <i data-lucide="info" class="w-16 h-16 text-black"></i>
                </div>
                <p class="text-2xl font-black uppercase text-black font-comic">Aucun événement trouvé !</p>
                <p class="text-lg font-bold text-slate-600 mt-2">Essayez une autre recherche, voyageur temporel.</p>
            </div>
        `;
    } else {
        const itemsHtml = filtered.map((item, index) => {
            // Logique pour alterner gauche/droite sur desktop
            const isEven = index % 2 === 0;
            const rowClass = isEven ? 'md:flex-row-reverse' : '';
            
            // Utilisation de l'image perso OU de l'image générée
            const imageUrl = item.image && item.image.trim() !== "" ? item.image : getComicImageUrl(item.title);
            
            return `
            <div class="relative flex flex-col md:flex-row gap-10 ${rowClass} items-center md:items-stretch group">
                
                <!-- Point Central (Desktop) -->
                <div class="absolute left-1/2 top-12 w-8 h-8 rounded-full bg-yellow-400 border-4 border-black z-10 transform -translate-x-1/2 hidden md:flex items-center justify-center shadow-[0_0_0_4px_white]">
                    <div class="w-2 h-2 bg-black rounded-full"></div>
                </div>

                <!-- Badge Date (Mobile) -->
                <div class="md:hidden flex items-center gap-2 self-start bg-yellow-400 border-2 border-black text-black px-6 py-3 font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-1 mb-2">
                    <i data-lucide="calendar" class="w-6 h-6"></i>
                    ${item.year}
                </div>

                <!-- Carte Style BD -->
                <div class="w-full md:w-[calc(50%-3rem)] bg-white border-4 border-black p-0 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 comic-card relative overflow-hidden flex flex-col">
                    
                    <!-- Image -->
                    <div class="w-full h-80 border-b-4 border-black bg-white relative overflow-hidden group">
                        <img 
                            src="${imageUrl}" 
                            alt="${item.title}"
                            class="w-full h-full object-cover filter contrast-125 saturate-150 transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                            onerror="this.onerror=null; this.src='${getComicImageUrl(item.title)}';" 
                        />
                        <div class="absolute inset-0 pattern-dots opacity-10 pointer-events-none"></div>
                    </div>

                    <div class="p-6 flex flex-col flex-grow">
                        <!-- En-tête -->
                        <div class="flex justify-between items-start mb-4">
                            <h2 class="text-4xl font-black uppercase leading-tight transform -rotate-1 text-black drop-shadow-sm font-comic tracking-wide">
                                ${item.title}
                            </h2>
                            <!-- Badge Date (Desktop) -->
                            <span class="hidden md:inline-block bg-yellow-400 text-black border-2 border-black px-4 py-2 text-xl font-black whitespace-nowrap shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform rotate-2">
                                ${item.year}
                            </span>
                        </div>
                        
                        <!-- Acteur -->
                        <div class="inline-flex items-center gap-2 bg-blue-100 border-2 border-black px-3 py-1 mb-4 self-start rounded-md shadow-sm">
                            <i data-lucide="user" class="w-4 h-4"></i>
                            <span class="font-bold text-sm uppercase">${item.actor}</span>
                        </div>
                        
                        <!-- Description (Bulle) -->
                        <div class="relative bg-slate-50 border-2 border-black p-4 mt-auto rounded-xl">
                            <div class="absolute -top-3 left-6 w-4 h-4 bg-slate-50 border-t-2 border-l-2 border-black transform rotate-45"></div>
                            <p class="text-slate-900 font-medium text-base md:text-lg leading-relaxed text-justify hyphens-auto">
                                ${item.description}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Espaceur (Desktop) -->
                <div class="hidden md:block w-[calc(50%-3rem)]"></div>
            </div>
            `;
        }).join('');

        mainContainer.innerHTML = `
            <div class="relative">
                <!-- Ligne Centrale -->
                <div class="absolute left-8 md:left-1/2 top-0 bottom-0 w-3 bg-black transform -translate-x-1/2 hidden md:block pattern-dots"></div>
                
                <div class="space-y-16">
                    ${itemsHtml}
                </div>
            </div>
        `;
    }

    // Ré-initialisation des icônes Lucide après injection HTML
    lucide.createIcons();
};

// --- ÉCOUTEURS D'ÉVÉNEMENTS ---
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    render();
});

sortBtn.addEventListener('click', () => {
    currentSort = currentSort === 'asc' ? 'desc' : 'asc';
    render();
});

// Rendu initial au chargement
render();
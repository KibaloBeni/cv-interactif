// --- Fonction de recherche ---
function searchCV() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const searchField = document.getElementById('searchField').value;

    removeHighlights();
    if (!searchTerm.trim()) return;

    let sectionsToSearch = [];
    if (searchField === 'all') {
        sectionsToSearch = document.querySelectorAll('.cv-content section');
    } else {
        sectionsToSearch = [document.getElementById(searchField)];
    }

    sectionsToSearch.forEach(section => {
        if (section) {
            const textNodes = getTextNodesIn(section);
            textNodes.forEach(node => {
                const nodeText = node.nodeValue.toLowerCase();
                if (nodeText.includes(searchTerm)) {
                    const parent = node.parentNode;
                    if (parent.classList.contains('highlight')) return;

                    const replacedText = node.nodeValue.replace(new RegExp(searchTerm, 'gi'), match => {
                        return `<span class="highlight">${match}</span>`;
                    });

                    parent.innerHTML = parent.innerHTML.replace(node.nodeValue, replacedText);
                }
            });
        }
    });

    const firstHighlight = document.querySelector('.highlight');
    if (firstHighlight) {
        firstHighlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function getTextNodesIn(node) {
    let textNodes = [];
    if (node.nodeType === 3) {
        textNodes.push(node);
    } else {
        node.childNodes.forEach(child => {
            textNodes.push(...getTextNodesIn(child));
        });
    }
    return textNodes;
}

function removeHighlights() {
    const highlights = document.querySelectorAll('.highlight');
    highlights.forEach(highlight => {
        const parent = highlight.parentNode;
        parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
        parent.normalize();
    });
}

document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchCV();
    }
});

// --- Ajout et modification ---
function addItem(sectionId) {
    const section = document.getElementById(sectionId);
    const ul = section.querySelector("ul");
    const newItem = prompt("Entrez une nouvelle information :");

    if (newItem) {
        const li = document.createElement("li");
        li.textContent = newItem;
        ul.appendChild(li);
        saveCV();
    }
}

// --- Édition directe ---
function makeEditable() {
    document.querySelectorAll("li, h4, p").forEach(el => {
        el.setAttribute("contenteditable", "true");
        el.addEventListener("blur", () => {
            saveCV();
        });
    });
}

// --- Sauvegarde ---
function saveCV() {
    localStorage.setItem("cvContent", document.querySelector(".cv-content").innerHTML);
}

// --- Chargement ---
window.onload = function () {
    const saved = localStorage.getItem("cvContent");
    if (saved) {
        document.querySelector(".cv-content").innerHTML = saved;
    }
    makeEditable();
};

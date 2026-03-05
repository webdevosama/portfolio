const words = [
    "AI Solutions.",
    "Scalable Systems.",
    "Neural Architectures.",
    "Modern Software."
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typeSpeed = 150;
const deleteSpeed = 100;
const pauseTime = 2000;

function type() {
    const target = document.getElementById("typewriter");
    const fullWord = words[i];

    if (isDeleting) {
        currentWord = fullWord.substring(0, j - 1);
        j--;
    } else {
        currentWord = fullWord.substring(0, j + 1);
        j++;
    }

    target.innerHTML = currentWord;

    let timeout = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && j === fullWord.length) {
        timeout = pauseTime;
        isDeleting = true;
    } else if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
        timeout = 500;
    }

    setTimeout(type, timeout);
}

// Start the effect
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(type, 1000);
});

const myProjects = [
    {
        title: "Abuhassanien Platform",
        desc: "Personal ecosystem showcasing advanced web integration.",
        link: "https://abuhassanien.netlify.app",
        tags: ["Vue", "Netlify", "UI/UX"]
    },
    {
        title: "AI Agent Framework",
        desc: "A custom framework for multi-agent collaboration.",
        link: "#",
        tags: ["Python", "OpenAI", "LangChain"]
    }
];

function loadProjects() {
    const container = document.getElementById('project-grid');
    if(!container) return;

    container.innerHTML = myProjects.map(project => `
        <a href="${project.link}" target="_blank" class="group bg-slate-900/40 border border-slate-800 p-1 rounded-2xl hover:border-cyan-500/50 transition-all duration-500">
            <div class="bg-slate-950 rounded-xl p-6">
                <h3 class="text-xl font-bold text-white group-hover:text-cyan-400">${project.title}</h3>
                <p class="text-slate-400 text-sm my-4">${project.desc}</p>
                <div class="flex gap-2">
                    ${project.tags.map(tag => `<span class="px-2 py-1 bg-slate-800 text-cyan-400 text-[10px] font-mono rounded">${tag}</span>`).join('')}
                </div>
            </div>
        </a>
    `).join('');
}

// Call this in your DOMContentLoaded listener
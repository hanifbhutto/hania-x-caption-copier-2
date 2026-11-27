// Array of 5 generated X captions
const captions = [
    "🚀 Consistency is the real superpower. Build in public, ship fast, and let your work speak for itself. What are you building today? #BuildInPublic #IndieHacker",
    "💡 Simplicity is the ultimate sophistication. Stop overthinking your features and launch the MVP. Your users will guide the way. 🛠️ #StartupLife #Code",
    "🔥 Focus on the process, not just the outcome. Small daily improvements compound into massive results over time. Keep pushing! 📈 #Productivity #Motivation",
    "✨ Design is not just what it looks like and feels like. Design is how it works. Always keep the user experience at the core. 🎨 #UIUX #DesignThinking",
    "🌟 Your network is your net worth. Surround yourself with people who challenge you, inspire you, and help you grow. Who's in your corner? 🤝 #Networking #Growth"
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('captions-container');

    // Render captions
    captions.forEach((text, index) => {
        const card = document.createElement('div');
        card.className = 'caption-card';

        const p = document.createElement('p');
        p.className = 'caption-text';
        p.textContent = text;

        const btn = document.createElement('button');
        btn.className = 'copy-btn';
        btn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
        
        btn.addEventListener('click', () => {
            navigator.clipboard.writeText(text).then(() => {
                showToast();
                animateButton(btn);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });

        card.appendChild(p);
        card.appendChild(btn);
        container.appendChild(card);
    });
});

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function animateButton(btn) {
    const originalHTML = btn.innerHTML;
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
    btn.classList.add('copied');
    
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('copied');
    }, 2000);
}
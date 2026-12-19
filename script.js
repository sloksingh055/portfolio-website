// Typing effect for the hero section
const roles = ["Student 🎓", "AI/ML Learner 🤖", "Team Gladiatior ⚔️", "Hackathon Builder 💡"];
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
const word = roles[roleIndex];
typed.textContent = word.slice(0, charIndex);
if (!deleting && charIndex < word.length) { charIndex++; setTimeout(typeLoop, 80); }
else if (!deleting) { deleting = true; setTimeout(typeLoop, 1400); }
else if (charIndex > 0) { charIndex--; setTimeout(typeLoop, 40); }
else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeLoop, 300); }
}
if (typed) typeLoop();
// Scroll-reveal animations
const observer = new IntersectionObserver((entries) => {
entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
console.log("Welcome to Slok Singh's portfolio! ⚔️");

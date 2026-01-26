function toggleMore() {
    const dots = document.getElementById("dots");
    const moreText = document.getElementById("more");
    const btn = document.getElementById("moreBtn");

    if (dots.style.display === "none") {
        dots.style.display = "inline";
        moreText.style.display = "none";
        btn.innerHTML = "Read more";
    } else {
        dots.style.display = "none";
        moreText.style.display = "inline";
        btn.innerHTML = "Read less";
    }
}
//on contact part
function submitForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if(name && email && message){
        alert(`Thank you ${name}! Your message has been received.`);
        document.getElementById("contactForm").reset();
    } else {
        alert("Please fill all fields.");
    }

    return false; // Prevent actual submission for now
}
// Select all navbar links
document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelectorAll(".navbar a");
    const sections = document.querySelectorAll(".section");

    // Smooth scroll SPA behavior
    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();

            const id = link.getAttribute("href").substring(1);
            const target = document.getElementById(id);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Reveal sections on scroll (animation)
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(section => observer.observe(section));
});
///contcts
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const phoneNumber = "255754922498"; 
    
    const text = `Hello Chance,%0A%0AName: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

    const whatsappURL = `https://wa.me/${255754922498}?text=${text}`;

    window.open(whatsappURL, "_blank");
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementsByClassName('ul');

hamburger.addEventListener('click', () => {
    ul.classList.toggle('active');
});
    const hambu = document.querySelector("button");

    const navlinks = document.querySelector(".ul");

    hambu.addEventListener("click",()=>{
        navlinks.classList.toggle("open");
    });
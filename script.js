// 1. Data: change your information here
const menu = ["Home", "About", "Education", "Goals", "Media"];
const words = ["LEARN", "EXPLORE", "CREATE", "GROW"];
const institute = "Dushanbe Innovation Institute";

const cards = [
    { icon: "⌂", title: "Dushanbe<br>Innovation Institute", text: "Currently studying at DII in Dushanbe, Tajikistan.", link: "Institute website", url: "https://dii.tj/ru" },
    { icon: "◎", title: "Learning<br>& Discovery", text: "Exploring technology and learning about different areas of IT.", link: "My goals", url: "#goals" },
    { icon: "✳", title: "Starting<br>from Zero", text: "No professional experience or programming-language skills yet. This is the start of my journey.", link: "Connect with me", url: "#contact" }
];

const socials = [
    { icon: "◎", name: "Instagram", text: "My Instagram profile", url: "https://www.instagram.com/ta1abshoh.8" },
    { icon: "⌘", name: "GitHub", text: "My projects", url: "https://github.com/11II11" },
    {
        icon: "✉",
        name: "Email",
        text: "ta1abshohl8@gmail.com",
        url: "mailto:ta1abshohl8@gmail.com"
    }
];

const brand = (name) => `
  <a class="brand" href="#home"><span class="brand-mark">T</span>
  <span>${name}<span class="brand-dot">.</span></span></a>`;

const heading = (kicker, line1, line2, note) => `
  <div class="section-heading heading-row">
    <div><span class="section-kicker">${kicker}</span>
    <h2>${line1}<br><span>${line2}</span></h2></div>
    <p class="heading-note">${note}</p>
  </div>`;

document.getElementById("app").innerHTML = `
<div class="page-glow glow-one"></div>
<div class="page-glow glow-two"></div>

<header class="navbar">
  ${brand("TALABSHO")}
  <nav class="nav-links">
    ${menu.map(item => `<a href="#${item.toLowerCase()}">${item}</a>`).join("")}
  </nav>
  <a class="nav-contact" href="#contact">Let's talk <span>↗</span></a>
</header>

<main>
  <section class="hero section-wrap" id="home">
    <div>
      <div class="eyebrow"><span class="status-dot"></span>STUDENT · FUTURE SOFTWARE ENGINEER</div>
      <h1>Hey, I'm<br><span>Talabsho.</span></h1>
      <p class="hero-description">I'm a student at ${institute}, interested in technology and learning how digital products are created.</p>
      <div class="hero-actions">
        <a class="button button-primary" href="#about">Discover my story <span>↘</span></a>
        <a class="button button-ghost" href="#contact">Get in touch <span>↗</span></a>
      </div>
      <div class="hero-meta">
        <div><strong>Student</strong><span>Current status</span></div>
        <div><strong>DII</strong><span>My institute</span></div>
        <div><strong>∞</strong><span>Always learning</span></div>
      </div>
    </div>
    <div class="hero-visual">
      <div class="photo-frame">
        <img src="vvphoto.jpg" alt="Talabsho">
        <div class="photo-label"><span class="status-dot"></span>Student at DII · Dushanbe</div>
      </div>
      <div class="floating-card card-top"><span class="mini-icon">✳</span><span>Stay curious<br>keep learning</span></div>
      <div class="floating-card card-bottom"><span class="mini-icon">⌘</span><span>Learn. Practice.<br>Grow.</span></div>
      <div class="orbit orbit-one"></div>
      <div class="orbit orbit-two"></div>
    </div>
  </section>

  <section class="intro-strip">
    <div class="section-wrap strip-inner">
      ${words.map(word => `<span>${word}</span>`).join("<i>✳</i>")}
    </div>
  </section>

  <section class="about section-wrap section-space" id="about">
    <div class="section-heading">
      <span class="section-kicker">About me</span>
      <h2>A little about<br><span>who I am.</span></h2>
    </div>
    <div class="about-content">
      <p class="lead">I'm currently a student at <a href="https://dii.tj/ru">${institute}</a> in Dushanbe.</p>
      <p>I'm at the beginning of my professional journey. I don't have work experience yet, and I am not currently employed.</p>
      <p>I am still exploring the world of technology and developing my knowledge step by step. I haven't learned any programming languages yet, but I'm interested in discovering this field.</p>
      <a class="text-link" href="https://dii.tj/ru">Visit my institute's website <span>↗</span></a>
    </div>
  </section>

  <section class="section-wrap section-space" id="education">
    ${heading("Education", "Where my journey", "is beginning.", "Learning, discovering new subjects and building a foundation for the future.")}
    <div class="expertise-grid">
      ${cards.map((card, i) => `
        <article class="skill-card ${i === 0 ? "featured" : ""}">
          <div class="skill-top"><span class="skill-number">0${i + 1}</span><span class="skill-icon">${card.icon}</span></div>
          <h3>${card.title}</h3>
          <p>${card.text}</p>
          <a href="${card.url}">${card.link} <span>↗</span></a>
        </article>`).join("")}
    </div>
  </section>

  <section class="section-wrap section-space" id="goals">
    ${heading("My journey", "One step at a time.", "A lot ahead.", "I'm at the beginning of my path. My focus is to learn, practice and find the areas of technology I enjoy most.")}
    <article class="project-card">
      <div class="project-copy">
        <span class="project-tag">CURRENT CHAPTER</span>
        <h3>Learning<span>.</span></h3>
        <p>Right now, I'm focusing on my studies and exploring the possibilities in technology. I'll add skills, projects and achievements here as I grow.</p>
        <a class="button button-light" href="https://dii.tj/ru">Explore DII <span>↗</span></a>
      </div>
      <div class="project-art">
        <div class="art-ring ring-a"></div>
        <div class="art-ring ring-b"></div>
        <div class="art-core">T<span>.</span></div>
        <span class="art-caption">LEARN / PRACTICE / PROGRESS</span>
      </div>
    </article>
  </section>

  <section class="section-wrap section-space" id="media">
    ${heading("Social media", "Find me", "online.", "Follow my journey and stay connected with me.")}
    <div class="media-grid">
      ${socials.map(s => `
        <a class="media-card" href="${s.url}">
          <span class="media-symbol">${s.icon}</span>
          <span><strong>${s.name}</strong><small>${s.text}</small></span>
          <b>↗</b>
        </a>`).join("")}
    </div>
  </section>

  <section class="contact section-wrap" id="contact">
    <span class="section-kicker">Contact</span>
    <h2>Let's connect<br><span>and share ideas.</span></h2>
    <p>Have a question or an interesting idea? Feel free to contact me.</p>
    <a class="button button-primary" href="mailto:ta1abshohl8@gmail.com">Get in touch <span>↗</span></a>
  </section>
</main>

<footer class="footer section-wrap">
  ${brand("TALABSHO")}
  <span>© ${new Date().getFullYear()} Talabsho. Personal portfolio.</span>
  <a href="#home">Back to top ↑</a>
</footer>`;

// 4. Highlight the menu link of the section on screen
const links = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e =>
    links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id)));
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(s => observer.observe(s));

// The page is built by JS, so jump to #section after it exists
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
<img src="/avaatarsss.jpg" alt="Talabsho"></img>
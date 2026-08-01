// render.js — construit le HTML de chaque section à partir de CONTENT (content.js).
// Pour changer le design : style.css. Pour changer les textes : content.js. Ce fichier ne fait que les assembler.

function renderHero(c){
  document.getElementById('hero').querySelector('.content').innerHTML = `
    <div class="kicker">${c.kicker}</div>
    <h1>${c.name}</h1>
    <div class="role">${c.role}</div>
    <p class="tagline">${c.tagline}</p>
    <div class="tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
  `;
}

function sectionHead(number, eyebrow, title, sub){
  return `
    <span class="eyebrow">${number} — ${eyebrow}</span>
    <h2>${title}</h2>
    ${sub ? `<p class="sub">${sub}</p>` : ''}
  `;
}

function renderAbout(c){
  const el = document.getElementById('about');
  el.querySelector('.sec-head').innerHTML = sectionHead(c.number, c.eyebrow, c.title);
  el.querySelector('.body').innerHTML = `
    ${c.paragraphs.map(p => `<p>${p}</p>`).join('')}
    <div class="traits">${c.traits.map(t => `<span class="trait">${t}</span>`).join('')}</div>
  `;
}

function renderLangues(c){
  const el = document.getElementById('langues');
  el.querySelector('.sec-head').innerHTML = sectionHead(c.number, c.eyebrow, c.title);
  el.querySelector('.skill-grid').innerHTML = c.items.map(i => `
    <div class="skill-cat"><h4>${i.name}</h4><ul><li>${i.level}</li></ul></div>
  `).join('');
}

function renderParcours(c){
  const el = document.getElementById('parcours');
  el.querySelector('.sec-head').innerHTML = sectionHead(c.number, c.eyebrow, c.title);
  el.querySelector('.body').innerHTML = c.timeline.map(item => `
    <div class="tl-item">
      <div class="tl-date">${item.date}</div>
      <div>
        ${item.blocks.map((b,i) => `
          <h3 class="${i>0 ? 'sub-title' : ''}">${b.title}</h3>
          <p>${b.text}</p>
          ${b.status ? `<span class="status-pill">${b.status}</span>` : ''}
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderCompetences(c){
  const el = document.getElementById('competences');
  el.querySelector('.sec-head').innerHTML = sectionHead(c.number, c.eyebrow, c.title);
  el.querySelector('.skill-grid').innerHTML = c.categories.map(cat => `
    <div class="skill-cat">
      <h4>${cat.name}</h4>
      <ul>${cat.items.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
  `).join('');
}

function projCard(p){
  return `
    <div class="proj-card ${p.placeholder ? 'placeholder' : ''}">
      <span class="proj-num">${p.num}</span>
      <span class="role">${p.role}</span>
      <h3>${p.title}</h3>
      ${p.quote ? `<p class="proj-quote">${p.quote}</p>` : ''}
      <dl class="proj-meta">
        ${p.meta.map(m => `<dt>${m.label}</dt><dd class="${m.toFill ? 'to-fill' : ''}">${m.value}</dd>`).join('')}
      </dl>
    </div>
  `;
}

function renderProjets(c){
  const el = document.getElementById('projets');
  el.querySelector('.sec-head').innerHTML = sectionHead(c.number, c.eyebrow, c.title, c.sub);
  el.querySelector('.body').innerHTML = c.groups.map(g => `
    <p class="eyebrow group-label">${g.label}</p>
    <div class="projects reveal">${g.items.map(projCard).join('')}</div>
  `).join('');
}

function renderRealisations(c){
  const el = document.getElementById('realisations');
  el.querySelector('.sec-head').innerHTML = sectionHead(c.number, c.eyebrow, c.title, c.sub);
  el.querySelector('.gallery').innerHTML = c.tiles.map(t => t.image ? `
    <div class="gallery-tile has-image">
      <img src="${t.image}" alt="${t.label}" loading="lazy">
      <span class="tile-label">${t.label}</span>
    </div>
  ` : `
    <div class="gallery-tile"><span class="plus">+</span>${t.label}</div>
  `).join('');
}

function renderObjectif(c){
  const el = document.getElementById('objectif');
  el.querySelector('.sec-head').innerHTML = sectionHead(c.number, c.eyebrow, c.title, c.sub);
  el.querySelector('.roles').innerHTML = c.roles.map((r,i) => `
    <div class="role-row ${r.primary ? 'primary' : ''}">
      <span class="rn">0${i+1}</span>
      <h3>${r.title}${r.tag ? `<span class="tag-mini">${r.tag}</span>` : ''}</h3>
    </div>
  `).join('');
}

function renderContact(c){
  const el = document.getElementById('contact');
  el.querySelector('.reveal').innerHTML = `
    <span class="eyebrow">${c.number} — ${c.eyebrow}</span>
    <h2>${c.title}</h2>
    <p class="sub" style="max-width:520px;">${c.sub}</p>
    <div class="contact-wrap">
      <div class="contact-links">
        <a class="btn-demo btn-primary" href="mailto:${c.email}">Envoyer un email</a>
        <a class="btn-demo btn-secondary" href="https://www.linkedin.com/in/yharana-fanomezantsoaniaina-b534a6368" target="_blank" rel="noopener">${c.LinkedIn}</a>
      </div>
    </div>
    <div class="signature-block">
      <p class="sign">${c.signature}</p>
      <div class="dots">
        <span class="dot" style="background:var(--violet);"></span>
        <span class="dot" style="background:var(--mauve);"></span>
        <span class="dot" style="background:var(--rose);"></span>
      </div>
    </div>
    <footer>${c.footer}</footer>
  `;
  
}

function renderAll(){
  renderHero(CONTENT.hero);
  renderAbout(CONTENT.about);
  renderLangues(CONTENT.langues);
  renderParcours(CONTENT.parcours);
  renderCompetences(CONTENT.competences);
  renderProjets(CONTENT.projets);
  renderRealisations(CONTENT.realisations);
  renderObjectif(CONTENT.objectif);
  renderContact(CONTENT.contact);
}

function initInteractions(){
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); } }); }, {threshold:0.15});
  reveals.forEach(r=>io.observe(r));

  const nodes = document.querySelectorAll('.node');
  const sections = document.querySelectorAll('section:not(#hero)');
  const progressBar = document.getElementById('threadProgress');

  function onScroll(){
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    progressBar.style.height = Math.min(100,(scrollTop/scrollHeight)*100) + '%';
    let activeIndex = -1;
    sections.forEach((s,i)=>{ const rect = s.getBoundingClientRect(); if(rect.top < window.innerHeight*0.5) activeIndex = i; });
    nodes.forEach((n,i)=> n.classList.toggle('active', i===activeIndex));
  }
  document.addEventListener('scroll', onScroll);
  onScroll();
}

document.addEventListener('DOMContentLoaded', function(){
  renderAll();
  initInteractions();
});

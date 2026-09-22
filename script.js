const cases = {
  peak: { type: 'MCA final-year group project · 3 members', title: 'Peak Fitness', sections: [
    ['Overview', 'A full-stack fitness and e-commerce application designed to organize personalized workout planning, training consistency, and related commerce workflows.'],
    ['Problem & approach', 'Training plans are more useful when they reflect a person’s goals and constraints. The app collects profile details including age, current and desired weight, training days, physique type, and available equipment to shape routines.'],
    ['My contribution', 'Worked on frontend/backend integration, Stripe payment integration, Stripe webhook integration, and connecting application services. This was collaborative group work; the project is not represented as a solo build.'],
    ['Implemented features', 'Customized workout routines; workout cards with up to six exercises per day; localStorage streak tracking; AI workout-plan storage using the aiWorkoutPlan key; Sanity CMS; e-commerce functionality where applicable; Stripe payments and webhooks.'],
    ['Stack & lessons', 'React, Tailwind CSS, Node.js, Express, REST APIs, MySQL, Sanity Studio, Stripe, charts, and animation tools. Integrating payments and services reinforced the importance of dependable interfaces between systems.'],
    ['Future improvements', 'Further refine workout personalization, data insights, and the end-to-end user experience.'] ] },
  north: { type: 'Freelance project work', title: 'North Star Support Bot', sections: [
    ['Objective', 'Support common customer questions through a focused chatbot experience.'],
    ['Customer-support flows', 'Confirmed work includes order tracking, returns support, and shipping support.'],
    ['Contribution', 'Worked on chatbot interaction, intent-recognition improvements, and the React frontend.'],
    ['Challenges & improvements', 'Support questions need language that is clear to customers and structured enough to route correctly. The work focused on improving recognition of user intent and making the interaction easier to follow.'],
    ['Verified outcome', 'The implemented work covers the documented support flows and frontend contribution. No client feedback, metrics, or deployment claims are presented here.'] ] },
  jarvis: { type: 'AI-powered personal assistant', title: 'JARVIS-X', sections: [
    ['Architecture', 'A client, server, shared, and database structure. The frontend uses Next.js on port 3000; the Express backend runs on port 5000.'],
    ['Implemented AI experience', 'OpenRouter AI integration, conversation history and context, and frontend/backend communication are implemented.'],
    ['Implemented tools', 'System information via get_system_info; downloads listing; file details; application launching; web search; and installed-application discovery.'],
    ['Security considerations', 'System and file tools should remain explicit about their scope and avoid exposing private credentials. Any future deployment should add suitable access controls and careful permission boundaries.'],
    ['Future direction', 'Voice interaction such as “Hey Jarvis” and a more refined interface are planned, not represented as completed features.'] ] }
};
const dialog = document.querySelector('#case-dialog');
const content = document.querySelector('#dialog-content');
document.querySelectorAll('.case-study').forEach(button => button.addEventListener('click', () => {
  const project = cases[button.dataset.project];
  content.innerHTML = `<div class="case-content"><p class="project-type">${project.type}</p><h2>${project.title}</h2>${project.sections.map(([heading, text]) => `<section><h3>${heading}</h3><p>${text}</p></section>`).join('')}</div>`;
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
const menu = document.querySelector('.menu-toggle'), navLinks = document.querySelector('.nav-links');
menu.addEventListener('click', () => { const open = navLinks.classList.toggle('open'); menu.setAttribute('aria-expanded', open); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { navLinks.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
const navItems = [...document.querySelectorAll('.nav-links a:not(.resume-link)')];
const sections = navItems.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' }); sections.forEach(section => observer.observe(section));
const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); } }), { threshold: .12 }); document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#contact-form').addEventListener('submit', event => { event.preventDefault(); const form = event.currentTarget, status = form.querySelector('.form-status'); if (!form.checkValidity()) { status.textContent = 'Please complete each field with a valid email address.'; form.reportValidity(); return; } status.textContent = 'Thanks - this demo form is not connected to a sending service yet.'; });

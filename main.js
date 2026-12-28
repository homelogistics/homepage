'use strict';
let lastBoardSection = 'main-home';
const validSections = new Set(['main-home','intro-summary','intro-map','business-zone','board-notice','board-general','board-announcement','board-view','board-privacy']);
function initSection(sectionId, scroll = true) {
  const id = validSections.has(sectionId) ? sectionId : 'main-home';
  document.querySelectorAll('.content-section').forEach(el => el.classList.toggle('active', el.id === id));
  const title = document.getElementById('hero-title');
  if (title) {
    if (id === 'main-home') title.innerHTML = '<img src="logo-white.svg" alt="홈앤로지스틱스" class="hero-logo">';
    else {
      const word = id.startsWith('intro-') ? 'COMPANY' : id === 'business-zone' ? 'BUSINESS' : 'COMMUNITY';
      title.replaceChildren();
      const first = document.createElement('span'); first.className = 'highlight'; first.textContent = word[0];
      title.append(first, document.createTextNode(word.slice(1)));
    }
  }
  document.getElementById('site-nav')?.classList.remove('open');
  document.querySelector('.menu-toggle')?.setAttribute('aria-expanded','false');
  document.querySelectorAll('.nav-item.open').forEach(el => { el.classList.remove('open'); el.querySelector('.nav-trigger')?.setAttribute('aria-expanded','false'); });
  if (scroll) window.scrollTo({top: id === 'main-home' ? 0 : Math.max(0, document.querySelector('.hero').offsetHeight - 60),behavior:'smooth'});
}
function showSection(sectionId) { const id = validSections.has(sectionId) ? sectionId : 'main-home'; history.pushState({sectionId:id},'',`#${id}`); initSection(id); }
function viewPost(type,title,date,content) {
  const current = document.querySelector('.content-section.active');
  if(current && current.id !== 'board-view') lastBoardSection = current.id;
  for(const [id,value] of Object.entries({'view-type':type,'view-title':title,'view-date':date,'view-content':content})) document.getElementById(id).textContent = value;
  showSection('board-view');
}
function goBackBoard(){showSection(lastBoardSection);}
window.showSection=showSection; window.viewPost=viewPost; window.goBackBoard=goBackBoard;
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-section]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();showSection(link.dataset.section);}));
  const toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('site-nav');
  toggle?.addEventListener('click',()=>{const opened=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));});
  document.querySelectorAll('.nav-trigger').forEach(button=>button.addEventListener('click',()=>{const parent=button.closest('.nav-item');const open=parent.classList.toggle('open');button.setAttribute('aria-expanded',String(open));}));
  document.getElementById('back-board')?.addEventListener('click',goBackBoard);
  window.addEventListener('popstate',()=>initSection(location.hash.slice(1)||'main-home'));
  initSection(location.hash.slice(1)||'main-home',false);
  fetch('privacy.html').then(response=>{if(!response.ok)throw new Error('privacy.html HTTP '+response.status);return response.text();}).then(html=>{document.getElementById('board-privacy').innerHTML=html;}).catch(()=>{document.getElementById('board-privacy').innerHTML='<h2 class="section-title">개인정보처리방침</h2><p>페이지를 불러오지 못했습니다. 다시 시도해주세요.</p>';});
});

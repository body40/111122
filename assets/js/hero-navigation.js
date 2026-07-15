document.addEventListener('DOMContentLoaded', () => {
  const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const articlePage = page.startsWith('post-');
  const linksByPage = {
    'index.html': [['من نحن', 'about.html'], ['شركاء النجاح', 'case-studies.html']],
    'about.html': [['شركاء النجاح', 'case-studies.html'], ['تواصل معنا', 'contact.html']],
    'case-studies.html': [['من نحن', 'about.html'], ['تواصل معنا', 'contact.html']],
    'specialized-programs.html': [['الشهادات الدولية', 'international-certifications.html'], ['تواصل معنا', 'contact.html']],
    'international-certifications.html': [['البرامج التخصصية', 'specialized-programs.html'], ['تواصل معنا', 'contact.html']],
    'corporate-training.html': [['البرامج التخصصية', 'specialized-programs.html'], ['تواصل معنا', 'contact.html']],
    'methodology.html': [['تدريب الشركات', 'corporate-training.html'], ['تواصل معنا', 'contact.html']],
    'blog.html': [['من نحن', 'about.html'], ['تواصل معنا', 'contact.html']],
    'contact.html': [['من نحن', 'about.html'], ['شركاء النجاح', 'case-studies.html']],
    'courses.html': [['البرامج التخصصية', 'specialized-programs.html'], ['الشهادات الدولية', 'international-certifications.html']],
    'course-hr-capability-accelerator.html': [['البرامج التخصصية', 'specialized-programs.html'], ['تواصل معنا', 'contact.html']],
    'course-leadership-foundations-bootcamp.html': [['البرامج التخصصية', 'specialized-programs.html'], ['تواصل معنا', 'contact.html']],
    'services.html': [['البرامج التخصصية', 'specialized-programs.html'], ['تدريب الشركات', 'corporate-training.html']],
    'experts.html': [['من نحن', 'about.html'], ['تواصل معنا', 'contact.html']],
    'faq.html': [['تواصل معنا', 'contact.html'], ['من نحن', 'about.html']],
    'resources.html': [['المقالات المعرفية', 'blog.html'], ['تواصل معنا', 'contact.html']],
    'industries.html': [['تدريب الشركات', 'corporate-training.html'], ['تواصل معنا', 'contact.html']],
    'hr-audit-checklist.html': [['المقالات المعرفية', 'blog.html'], ['تواصل معنا', 'contact.html']],
    'partners.html': [['شركاء النجاح', 'case-studies.html'], ['من نحن', 'about.html']]
  };

  const links = articlePage
    ? [['كل المقالات', 'blog.html'], ['تواصل معنا', 'contact.html']]
    : (linksByPage[page] || [['من نحن', 'about.html'], ['تواصل معنا', 'contact.html']]);

  const heroCopy = document.querySelector('.hero-premium-copy, .page-hero-copy, .post-header, .course-header, .hero-content');
  if (!heroCopy || heroCopy.querySelector('.hero-related-actions')) return;

  const actions = document.createElement('nav');
  actions.className = 'hero-related-actions';
  actions.setAttribute('aria-label', 'روابط مقترحة');

  links.forEach(([label, href], index) => {
    const link = document.createElement('a');
    link.className = `hero-related-link hero-related-link--${index === 0 ? 'primary' : 'secondary'}`;
    link.href = href;
    link.textContent = label;
    actions.appendChild(link);
  });

  heroCopy.appendChild(actions);
});

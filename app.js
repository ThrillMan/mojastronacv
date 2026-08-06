window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    // If the user scrolls down more than 50px, add the class
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

document.addEventListener('DOMContentLoaded', () => {

  const buttons = document.querySelectorAll('.show-more-btn');

  buttons.forEach(button => {
    button.addEventListener('click', function() {
      // Find the parent card of the clicked button
      const card = this.closest('.expandable-card');
      
      // Toggle the 'active' class to show/hide info
      card.classList.toggle('active');
      
      // Update accessibility attributes
      const isExpanded = card.classList.contains('active');
      this.setAttribute('aria-expanded', isExpanded);
      
      if (isExpanded) {
        this.innerHTML = 'Show Less Info <span class="icon">↑</span>';
      } else {
        this.innerHTML = 'Show More Info <span class="icon">↓</span>';
      }
    });
  });

  const showMoreProjectsBtn = document.getElementById('show-more-projects-btn');
  const projectList = document.querySelector('#project-section .list');
  
  if (showMoreProjectsBtn && projectList) {
    showMoreProjectsBtn.addEventListener('click', function() {
      projectList.classList.toggle('show-all');
      // Update accessibility attributes
      const isExpanded = projectList.classList.contains('show-all');
      this.setAttribute('aria-expanded', isExpanded);

      if (projectList.classList.contains('show-all')) {
        this.textContent = 'Show Less Projects';
      } else {
        this.textContent = 'Show More Projects';
        // Scroll back to the projects section when closing the list
        document.getElementById('project-section').scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});

const email = function(){
    var encoded = "bWFpbEB3b2pjaWVjaGdsYWR5c3ouY29t";
    var address = atob(encoded);

    var wrap = document.getElementById("email-wrap");
    wrap.innerHTML =
      '<a href="mailto:' + address + '">' + address + "</a>";
}
function filterprojects(category, button) {
    document.getElementById('grid').className = 'row filter-'+category;
    document.querySelectorAll('#filters.active').classList.remove('active');
    button.classList.add('active');
}
function showDetails(button) {
    const project = button.parentElement;
    document.getElementById('modalTitle').textContent = 
    project.querySelector('h5').textContent;
       document.getElementById('modalImg').src= 
    project.querySelector('Img').src;
       document.getElementById('modalDesc').textContent = 
  button.dataset.desc;
}

const themeBtn = document.getElementById('themeBtn');
 function applyTheme(dark) {
    document.body.classList.toggle('dark-theme', dark);
  themeBtn.textContent = dark ? 'Light' : 'Dark';
 }
 applyTheme(localStorage.getItem('theme') === 'dark');

 themeBtn.addEventListener('click', function() {
    const dark = !document.body.classList.contains('dark-theme');
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
 });

    document.getElementById('year').textContent = new Date().getFullYear();
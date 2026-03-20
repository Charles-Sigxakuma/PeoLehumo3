
document.addEventListener('DOMContentLoaded', () => {
    const toggles = document.querySelectorAll('.ekit-menu-dropdown-toggle');

    toggles.forEach(toggle => {
        toggle.addEventListener('click', function (e) {
          
            if (window.innerWidth > 991) return;

            e.preventDefault();               
            const parentLi = this.closest('li');

          
            document.querySelectorAll('li.open').forEach(item => {
                if (item !== parentLi) item.classList.remove('open');
            });

            parentLi.classList.toggle('open');
        });
    });
});

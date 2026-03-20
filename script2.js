
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.elementor-heading-title').forEach(function(el) {
       
        el.textContent = el.textContent.replace(/^\s*\/\/\s*/, '');
    });
});
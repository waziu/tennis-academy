document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
    });
});


(base_path / "index.html").write_text(index_html)
(base_path / "about.html").write_text(about_html)
(base_path / "services.html").write_text(services_html)
(base_path / "css/style.css").write_text(style_css)
(base_path / "js/script.js").write_text(script_js)


window.addEventListener('load', function () {
    setTimeout(function () {
        const loader = document.getElementById('loader');
        loader.classList.add('fade-out');
        setTimeout(function () {
            loader.remove();
            document.querySelector('main').classList.add('visible');
        }, 600);
    }, 2800);
});

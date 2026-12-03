(function () {
    document.querySelectorAll('.news-papers-toggle').forEach(function (button) {
        var papers = document.getElementById(button.getAttribute('aria-controls'));
        if (!papers) {
            return;
        }

        button.addEventListener('click', function () {
            var expanded = button.getAttribute('aria-expanded') === 'true';
            button.setAttribute('aria-expanded', String(!expanded));
            papers.hidden = expanded;
        });
    });
})();

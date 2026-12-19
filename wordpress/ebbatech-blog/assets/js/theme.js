(function () {
	var toggle = document.querySelector('.menu-toggle');
	var nav = document.getElementById('site-nav');
	if (!toggle || !nav) { return; }

	function setOpen(open) {
		nav.classList.toggle('is-open', open);
		toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		toggle.textContent = open ? toggle.getAttribute('data-close') : toggle.getAttribute('data-open');
	}

	toggle.addEventListener('click', function () {
		setOpen(toggle.getAttribute('aria-expanded') !== 'true');
	});

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
			setOpen(false);
			toggle.focus();
		}
	});

	nav.addEventListener('click', function (e) {
		if (e.target.closest('a') && window.matchMedia('(max-width: 980px)').matches) { setOpen(false); }
	});

	window.matchMedia('(min-width: 981px)').addEventListener('change', function (e) {
		if (e.matches) { setOpen(false); }
	});
})();

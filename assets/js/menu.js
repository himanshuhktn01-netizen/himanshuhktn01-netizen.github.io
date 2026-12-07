(function () {
	'use strict';

	var menu = document.getElementById('menu');
	var menuToggle = document.querySelector('.menu-toggle, .overview-menu-toggle');
	var selector = menu ? menu.querySelector('[data-product-selector]') : null;
	var productNavigation = menu ? menu.querySelector('[data-product-navigation]') : null;

	if (!menu || !menuToggle || !selector || !productNavigation)
		return;

	var isHomePage = document.body.classList.contains('homepage');
	var productCatalog = [
		{
			id: 'games',
			label: 'GAMES',
			products: [
				{
					id: 'goblin-slayer',
					label: 'GOBLIN SLAYER',
					versions: [
						{ label: 'ORIGINAL', href: isHomePage ? '#banner' : 'index.html#banner' },
						{ label: 'VERSION 1', href: isHomePage ? '#version-1' : 'index.html#version-1' },
						{ label: 'VERSION 2', href: isHomePage ? '#version-2' : 'index.html#version-2' },
						{ label: 'VERSION 3', href: isHomePage ? '#version-3' : 'index.html#version-3' }
					]
				}
			]
		}
	];

	var selectedCategory = 0;
	var selectedProduct = null;
	var categoryTrack = selector.querySelector('.product-category-track');
	var previousButton = selector.querySelector('.product-category-prev');
	var nextButton = selector.querySelector('.product-category-next');

	function setMenuOpen(open) {
		document.body.classList.toggle('is-menu-visible', open);
		menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

		if (!open) {
			selectedProduct = null;
			renderProductNavigation();
		}
	}

	function renderCategory() {
		var category = productCatalog[selectedCategory];
		categoryTrack.innerHTML = '';

		var button = document.createElement('button');
		button.type = 'button';
		button.className = 'product-category-option is-selected';
		button.setAttribute('aria-pressed', 'true');
		button.textContent = category.label;
		categoryTrack.appendChild(button);

		var hasMultiple = productCatalog.length > 1;
		previousButton.disabled = !hasMultiple;
		nextButton.disabled = !hasMultiple;

		if (selectedProduct === null && category.products.length)
			selectedProduct = category.products[0].id;

		renderProductNavigation();
	}

	function renderProductNavigation() {
		var category = productCatalog[selectedCategory];
		var product = category.products.find(function (item) {
			return item.id === selectedProduct;
		}) || category.products[0];

		productNavigation.innerHTML = '';

		if (!product)
			return;

		var productWrap = document.createElement('div');
		productWrap.className = 'menu-product-item';

		var productButton = document.createElement('button');
		productButton.type = 'button';
		productButton.className = 'menu-product-parent';
		productButton.setAttribute('aria-expanded', productWrap.classList.contains('is-open') ? 'true' : 'false');

		var productLabel = document.createElement('span');
		productLabel.textContent = product.label;
		var chevron = document.createElement('span');
		chevron.className = 'menu-product-chevron';
		chevron.setAttribute('aria-hidden', 'true');
		productButton.appendChild(productLabel);
		productButton.appendChild(chevron);

		var versionList = document.createElement('ul');
		versionList.className = 'menu-product-versions';

		product.versions.forEach(function (version) {
			var item = document.createElement('li');
			var link = document.createElement('a');
			link.href = version.href;
			link.textContent = version.label;
			item.appendChild(link);
			versionList.appendChild(item);
		});

		productButton.addEventListener('click', function () {
			var open = !productWrap.classList.contains('is-open');
			productWrap.classList.toggle('is-open', open);
			productButton.setAttribute('aria-expanded', open ? 'true' : 'false');

			if (open)
				productButton.focus();
		});

		productWrap.appendChild(productButton);
		productWrap.appendChild(versionList);
		productNavigation.appendChild(productWrap);
	}

	function moveCategory(direction) {
		if (productCatalog.length < 2)
			return;

		selectedCategory = (selectedCategory + direction + productCatalog.length) % productCatalog.length;
		selectedProduct = null;
		categoryTrack.classList.add('is-sliding');
		window.setTimeout(function () {
			categoryTrack.classList.remove('is-sliding');
		}, 260);
		renderCategory();
	}

	previousButton.addEventListener('click', function () {
		moveCategory(-1);
	});

	nextButton.addEventListener('click', function () {
		moveCategory(1);
	});

	menuToggle.addEventListener('click', function (event) {
		event.preventDefault();
		setMenuOpen(!document.body.classList.contains('is-menu-visible'));
	});

	menu.querySelectorAll('.links a').forEach(function (link) {
		link.addEventListener('click', function () {
			window.setTimeout(function () {
				setMenuOpen(false);
			}, 80);
		});
	});

	productNavigation.addEventListener('click', function (event) {
		var link = event.target.closest('a');
		if (link) {
			window.setTimeout(function () {
				setMenuOpen(false);
			}, 80);
		}
	});

	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape')
			setMenuOpen(false);
	});

	menu.addEventListener('click', function (event) {
		if (event.target === menu)
			setMenuOpen(false);
	});

	renderCategory();
}());

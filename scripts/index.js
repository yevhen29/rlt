const links = document.querySelectorAll('.select-rooms__link');
let burger = document.querySelector('.header__burger');
let nav = document.querySelector('.header__list');
let body = document.body;
let overlay = document.querySelector('.overlay');
const openBtn = document.querySelector('.open-modal');
const secondOpenBtn = document.querySelector('.modal-button');
const modal = document.querySelector('.modal-window__container');
const closeBtn = document.querySelector('.modal-window__close');
const floorSelect = document.querySelector('.floor-select');

links.forEach(link => {
	link.addEventListener('click', (e) => {

		e.preventDefault();

		if (link.classList.contains('active')) {
			link.classList.remove('active');
			return;
		}

		links.forEach(l => l.classList.remove('active'));

		link.classList.add('active');
	});
});

document.addEventListener('click', (e) => {

	if (!e.target.closest('.select-rooms__link')) {
		links.forEach(l => l.classList.remove('active'));
	}
});

burger.addEventListener('click', function(e) {

	e.stopPropagation();

	nav.classList.toggle('active-burger');

	body.classList.toggle('no-scroll');

	burger.classList.toggle('active-burger-2');

	overlay.classList.toggle('active-burger-2');
});

function closeBurger() {

	nav.classList.remove('active-burger');

	burger.classList.remove('active-burger-2');
}

document.addEventListener('click', function(e) {

	if (!nav.contains(e.target) && !burger.contains(e.target)) {

		closeBurger();

		body.classList.remove('no-scroll');

		overlay.classList.remove('active-burger-2');
	}
});

overlay.addEventListener('click', function() {

	closeBurger();

	body.classList.remove('no-scroll');

	overlay.classList.remove('active-burger-2');
});

function openModal(e) {

	e.preventDefault();

	e.stopPropagation();

	closeBurger();

	modal.classList.add('active');

	overlay.classList.add('active-burger-2');

	body.classList.add('no-scroll');
}

function closeModal() {

	modal.classList.remove('active');

	overlay.classList.remove('active-burger-2');

	body.classList.remove('no-scroll');
}

if (openBtn) {
	openBtn.addEventListener('click', openModal);
}

if (secondOpenBtn) {
	secondOpenBtn.addEventListener('click', openModal);
}

closeBtn.addEventListener('click', closeModal);

overlay.addEventListener('click', closeModal);

document.querySelectorAll('.form__input-wrapper').forEach((el, i) => {

	el.style.transitionDelay = `${i * 0.1}s`;
});

const video = document.querySelector('.about-us__video');

if (video) {

	const overlay = video.querySelector('.about-us__overlay');

	const iframe = video.querySelector('iframe');

	overlay.addEventListener('click', () => {

		overlay.style.display = 'none';

		if (iframe.src.includes('?')) {

			iframe.src += '&autoplay=1';

		} else {

			iframe.src += '?autoplay=1';
		}
	});
}

if (floorSelect) {
	const button = floorSelect.querySelector('.floor-select__button');
	const current = floorSelect.querySelector('.floor-select__current');
	const items = floorSelect.querySelectorAll('.floor-select__item');

	// открыть / закрыть
	button.addEventListener('click', () => {
		floorSelect.classList.toggle('active');
	});

	// выбор этажа
	items.forEach(item => {
		item.addEventListener('click', () => {

			items.forEach(el => el.classList.remove('active'));

			item.classList.add('active');

			current.textContent = item.textContent;

			floorSelect.classList.remove('active');
		});
	});

	document.addEventListener('click', (e) => {
		if (!floorSelect.contains(e.target)) {
			floorSelect.classList.remove('active');
		}
	});
}
/*const links = document.querySelectorAll('.select-rooms__link');
let burger = document.querySelector('.header__burger');
let nav = document.querySelector('.header__list');
let body = document.body;
let overlay = document.querySelector('.overlay');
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

	// 👇 добавили
	burger.classList.toggle('active-burger-2');
	overlay.classList.toggle('active-burger-2');
});

document.addEventListener('click', function(e) {
	if (!nav.contains(e.target) && !burger.contains(e.target)) {
		nav.classList.remove('active-burger');
		body.classList.remove('no-scroll');

		// 👇 добавили
		burger.classList.remove('active-burger-2');
		overlay.classList.remove('active-burger-2');
	}
});

// 👇 закрытие по клику на overlay
overlay.addEventListener('click', function() {
	nav.classList.remove('active-burger');
	body.classList.remove('no-scroll');
	burger.classList.remove('active-burger-2');
	overlay.classList.remove('active-burger-2');
});

//=============================================

const openBtn = document.querySelector('.open-modal');
const modal = document.querySelector('.modal-window__container');
const closeBtn = document.querySelector('.modal-window__close');

// открыть
openBtn.addEventListener('click', function(e) {
	e.preventDefault();

	modal.classList.add('active');
	overlay.classList.add('active-burger-2');
	body.classList.add('no-scroll');
});

// закрыть
function closeModal() {
	modal.classList.remove('active');
	overlay.classList.remove('active-burger-2');
	body.classList.remove('no-scroll');
}

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.querySelectorAll('.form__input-wrapper').forEach((el, i) => {
	el.style.transitionDelay = `${i * 0.1}s`;
});

openBtn.addEventListener('click', function(e) {
	e.preventDefault();

	closeBurger(); // закрыли бургер

	modal.classList.add('active');
	overlay.classList.add('active-burger-2');
	body.classList.add('no-scroll');
});*/















/*
const links = document.querySelectorAll('.select-rooms__link');
let burger = document.querySelector('.header__burger');
let nav = document.querySelector('.header__list');
let body = document.body;
let overlay = document.querySelector('.overlay');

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

document.addEventListener('click', function(e) {
	if (!nav.contains(e.target) && !burger.contains(e.target)) {
		closeBurger(); // 👈 заменили на функцию
		body.classList.remove('no-scroll');
		overlay.classList.remove('active-burger-2');
	}
});

// 👇 закрытие по клику на overlay
overlay.addEventListener('click', function() {
	closeBurger(); // 👈 используем функцию
	body.classList.remove('no-scroll');
	overlay.classList.remove('active-burger-2');
});

//=============================================

const openBtn = document.querySelector('.open-modal');
const modal = document.querySelector('.modal-window__container');
const closeBtn = document.querySelector('.modal-window__close');

// 👇 ДОБАВИЛИ функцию (её не было)
function closeBurger() {
	nav.classList.remove('active-burger');
	burger.classList.remove('active-burger-2');
}

// открыть модалку (ОДИН обработчик, второй удалили)
openBtn.addEventListener('click', function(e) {
	e.preventDefault();
	e.stopPropagation();

	closeBurger(); // 👈 ГЛАВНОЕ

	modal.classList.add('active');
	overlay.classList.add('active-burger-2');
	body.classList.add('no-scroll');
});

// закрыть модалку
function closeModal() {
	modal.classList.remove('active');
	overlay.classList.remove('active-burger-2');
	body.classList.remove('no-scroll');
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

		// 👇 универсально (работает с ? и без ?)
		if (iframe.src.includes('?')) {
			iframe.src += '&autoplay=1';
		} else {
			iframe.src += '?autoplay=1';
		}
	});
}*/




const links = document.querySelectorAll('.select-rooms__link');

let burger = document.querySelector('.header__burger');
let nav = document.querySelector('.header__list');

let body = document.body;

let overlay = document.querySelector('.overlay');

// 👇 кнопка открытия модалки
const openBtn = document.querySelector('.open-modal');

// 👇 НОВАЯ кнопка
const secondOpenBtn = document.querySelector('.modal-button');

const modal = document.querySelector('.modal-window__container');
const closeBtn = document.querySelector('.modal-window__close');



//==================================================
// select rooms
//==================================================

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



//==================================================
// burger
//==================================================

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



//==================================================
// modal
//==================================================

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


// 👇 старая кнопка
if (openBtn) {
	openBtn.addEventListener('click', openModal);
}

// 👇 новая кнопка
if (secondOpenBtn) {
	secondOpenBtn.addEventListener('click', openModal);
}

closeBtn.addEventListener('click', closeModal);

overlay.addEventListener('click', closeModal);



//==================================================
// stagger animation
//==================================================

document.querySelectorAll('.form__input-wrapper').forEach((el, i) => {

	el.style.transitionDelay = `${i * 0.1}s`;
});



//==================================================
// video
//==================================================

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
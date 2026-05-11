const buttons = document.querySelectorAll('button[type="submit"], .button');

buttons.forEach(button => {
	button.classList.add('animating-button');
});


const animatingTitle = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated-title');
      // Опционально: перестать отслеживать, если анимация нужна 1 раз
    //   animatingTitle.unobserve(entry.target);
    } else {
      // Опционально: убрать анимацию, если скролл вернулся вверх
      entry.target.classList.remove('animated-title');
    }
  });
});
const animatedTitle = document.querySelectorAll('.animating-title');
animatedTitle.forEach((el) => animatingTitle.observe(el));


const animatingButton = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated-button');
      // Опционально: перестать отслеживать, если анимация нужна 1 раз
      //   animatingTitle.unobserve(entry.target);
    } else {
      // Опционально: убрать анимацию, если скролл вернулся вверх
      entry.target.classList.remove('animated-button');
    }
  });
});
const animatedButton = document.querySelectorAll('.animating-button');
animatedButton.forEach((el) => animatingButton.observe(el));
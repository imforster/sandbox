(function () {
  document.querySelectorAll('[data-quiz]').forEach(function (quiz) {
    var buttons = quiz.querySelectorAll('.quiz-options button');
    var correct = quiz.querySelector('.quiz-feedback.correct');
    var incorrect = quiz.querySelector('.quiz-feedback.incorrect');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        if (button.disabled) return;
        var isCorrect = button.getAttribute('data-correct') === 'true';
        buttons.forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-correct') === 'true') b.classList.add('is-correct');
        });
        if (!isCorrect) button.classList.add('is-wrong');
        if (correct) correct.classList.toggle('show', isCorrect);
        if (incorrect) incorrect.classList.toggle('show', !isCorrect);
      });
    });
  });
})();

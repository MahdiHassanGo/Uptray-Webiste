const film = document.querySelector('dialog');
const video = film.querySelector('video');
document.querySelector('#play').onclick = () => {
  film.showModal();
  video.play().catch(() => video.focus());
};
document.querySelector('#close').onclick = () => film.close();
film.onclose = () => video.pause();
film.onclick = event => {
  if (event.target === film) film.close();
};

const preview = document.querySelector('#preview');
const choices = document.querySelectorAll('#choices details');
choices.forEach(choice => {
  choice.addEventListener('toggle', () => {
    if (!choice.open) return;
    choices.forEach(other => {
      if (other !== choice) other.open = false;
    });
    preview.src = 'light-' + choice.dataset.view + '.png';
    preview.alt = 'Uptray ' + choice.querySelector('summary').textContent;
  });
});

document.querySelector('.install-note a').addEventListener('click', () => {
  document.querySelector('#first-launch').open = true;
});

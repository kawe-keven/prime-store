// Imagens editoriais locais. Produtos mantêm a imagem vinculada ao seu cadastro.
const primeEditorialPhotos = [
  'public/assets/instagram/perfil-01.jpg',
  'public/assets/instagram/perfil-02.jpg',
  'public/assets/instagram/perfil-03.jpg',
  'public/assets/instagram/perfil-04.jpg',
  'public/assets/instagram/perfil-05.jpg',
  'public/assets/instagram/perfil-06.jpg',
  'public/assets/instagram/perfil-07.jpg',
  'public/assets/instagram/perfil-08.jpg',
  'public/assets/instagram/perfil-09.jpg'
];

const primeSiteRoot = new URL('../../', document.currentScript.src);
window.PrimeInstagramAssets = primeEditorialPhotos;

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-instagram-slot]').forEach(image => {
    const slot = image.dataset.instagramSlot;
    if (slot !== '' && primeEditorialPhotos[slot]) {
      image.src = new URL(primeEditorialPhotos[slot], primeSiteRoot).href;
    }
  });
});

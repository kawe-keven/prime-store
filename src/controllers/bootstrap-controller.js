window.addEventListener('load', async () => {
  await window.PrimeContentReady;
  window.PrimeControllers?.store?.init();
});

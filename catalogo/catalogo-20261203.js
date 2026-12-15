'use strict';

const selectedModel = document.getElementById('catalog-selected-model');
if (selectedModel) {
  document.querySelectorAll('.map-catalog-quote[data-model]').forEach(link => {
    link.addEventListener('click', () => {
      selectedModel.hidden = false;
      selectedModel.textContent = 'Modelo seleccionado: ' + link.dataset.model;
    });
  });
}

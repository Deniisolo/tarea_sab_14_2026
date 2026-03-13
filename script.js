const modal = document.getElementById('modal');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');
const scrollTopBtn = document.getElementById('scrollTopBtn');

const detailPanel = document.getElementById('detailPanel');
const detailTitle = document.getElementById('detailTitle');
const detailText = document.getElementById('detailText');
const closeDetail = document.getElementById('closeDetail');

const details = {
  nielsen: {
    title: 'Jakob Nielsen',
    text: 'Nielsen propuso 10 heurísticas de usabilidad que sirven como guía para evaluar interfaces. Entre ellas están la visibilidad del estado del sistema, la consistencia, la prevención de errores y el reconocimiento en lugar del recuerdo. Su enfoque ayuda a que los usuarios entiendan rápidamente cómo usar una web o aplicación.'
  },
  cooper: {
    title: 'Alan Cooper',
    text: 'Alan Cooper es una figura clave del diseño de interacción. Su mayor aporte fue impulsar el diseño centrado en las personas, especialmente a través del uso de personas o perfiles ficticios basados en usuarios reales. Esto permite diseñar productos que respondan a necesidades concretas y no solo a ideas técnicas.'
  },
  krug: {
    title: 'Steve Krug',
    text: 'Steve Krug explicó de manera muy práctica que una interfaz debe ser evidente y fácil de recorrer. Su famosa idea, “Don’t Make Me Think”, resume que el usuario no debería perder tiempo adivinando dónde hacer clic, cómo navegar o qué significa cada elemento. Menos confusión = mejor experiencia.'
  }
};

openModal.addEventListener('click', () => {
  modal.classList.remove('hidden');
});

closeModal.addEventListener('click', () => {
  modal.classList.add('hidden');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});

document.querySelectorAll('.detail-btn').forEach(button => {
  button.addEventListener('click', () => {
    const expert = button.dataset.expert;
    detailTitle.textContent = details[expert].title;
    detailText.textContent = details[expert].text;
    detailPanel.classList.remove('hidden');
  });
});

closeDetail.addEventListener('click', () => {
  detailPanel.classList.add('hidden');
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

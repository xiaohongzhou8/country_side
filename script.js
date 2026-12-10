const toggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('#primary-nav');
const translatedText = [...document.querySelectorAll('[data-nl]')].map((element) => ({
  element,
  english: element.textContent,
  dutch: element.dataset.nl,
}));
const translatedAttributes = [...document.querySelectorAll('[data-nl-aria-label], [data-nl-content]')].flatMap((element) =>
  ['aria-label', 'content']
    .filter((attribute) => element.hasAttribute(`data-nl-${attribute}`))
    .map((attribute) => ({
      element,
      attribute,
      english: element.getAttribute(attribute),
      dutch: element.getAttribute(`data-nl-${attribute}`),
    }))
);

function setLanguage(language) {
  document.documentElement.lang = language;
  translatedText.forEach(({ element, english, dutch }) => {
    element.textContent = language === 'nl' ? dutch : english;
  });
  translatedAttributes.forEach(({ element, attribute, english, dutch }) => {
    element.setAttribute(attribute, language === 'nl' ? dutch : english);
  });
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    localStorage.setItem('country-side-language', language);
    setLanguage(language);
  });
});

setLanguage(localStorage.getItem('country-side-language') === 'nl' ? 'nl' : 'en');

toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

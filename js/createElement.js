// создание HTML-элементов
export const createElement = (tag, className, parent, options = {}) => {
  const element = document.createElement(tag);
  element.className = className;

  // атрибуты
  if (options.attrs) {
    for (const key in options.attrs) {
      element.setAttribute(key, options.attrs[key]);
    }
  }

  // текст
  if (options.text) {
    element.textContent = options.text;
  }

  // изображение
  if (options.image) {
    element.src = options.image;
    element.alt = 'cover';
  }

  parent.append(element);
  return element;
};
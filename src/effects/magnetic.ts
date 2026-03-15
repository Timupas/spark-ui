import { animate } from "motion";

export const magnetic = (selector: string | HTMLElement) => {
  const elements = typeof selector === 'string' 
    ? document.querySelectorAll(selector) 
    : [selector];

  elements.forEach((el) => {
    (el as HTMLElement).addEventListener("mousemove", (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = (el as HTMLElement).getBoundingClientRect();
      
      // Вычисляем центр элемента
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);

      // Двигаем элемент в сторону курсора (на 30% от расстояния)
      animate(el, { x: x * 0.3, y: y * 0.3 }, { duration: 0.2 });
    });

    (el as HTMLElement).addEventListener("mouseleave", () => {
      // Возвращаем на место, когда курсор ушел
      animate(el, { x: 0, y: 0 }, { duration: 0.5 });
    });
  });
};
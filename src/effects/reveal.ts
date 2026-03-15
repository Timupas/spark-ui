import { animate, inView } from "motion";

export interface RevealOptions {
  distance?: number;
  duration?: number;
  delay?: number;
}

export const reveal = (
  selector: string | HTMLElement, 
  options: RevealOptions = {}
) => {
  const { distance = 50, duration = 0.8, delay = 0 } = options;

  // Указываем (entry: any), чтобы TS не ругался на отсутствие target
  return inView(selector, (entry: any) => {
    animate(
      entry.target, 
      { opacity: [0, 1], y: [distance, 0] },
      { duration, delay }
    );
  });
};
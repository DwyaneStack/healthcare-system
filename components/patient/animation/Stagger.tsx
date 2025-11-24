export const Container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};
export const Items = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};
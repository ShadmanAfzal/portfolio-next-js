export function getProjectCarouselScrollState(
  scrollLeft: number,
  clientWidth: number,
  scrollWidth: number
) {
  return {
    canScrollLeft: scrollLeft > 1,
    canScrollRight: scrollLeft + clientWidth < scrollWidth - 1,
  };
}

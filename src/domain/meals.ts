export const adherence = (rows: { diet: boolean }[]) =>
  Math.round((100 * rows.filter((x) => x.diet).length) / (rows.length || 1));

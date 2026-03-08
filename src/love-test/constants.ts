export const getSummaryFromDescription = (description: string): string => {
  if (!description) return '';
  return description.split('###')[0].trim();
};

export const formatDate = (
  value?: string,
) => {
  if (!value) {
    return '-';
  }

  return new Date(value).toLocaleString(
    'en-IN',
    {
      dateStyle: 'medium',
      timeStyle: 'short',
    },
  );
};
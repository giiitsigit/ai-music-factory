export function errorHandler(error, _req, res, _next) {
  // eslint-disable-next-line no-console
  console.error(error);
  res.status(500).json({ error: error.message || 'Internal server error' });
}

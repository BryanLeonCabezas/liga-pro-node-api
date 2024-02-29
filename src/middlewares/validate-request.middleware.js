export const validateRequest = (schema) => (req, res, next) => {
  try {
    const { body, params, query } = schema.parse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    Object.assign(req, {
      body,
      params,
      query,
    });

    next();
  } catch (error) {
    next(error);
  }
};

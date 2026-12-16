export function validateBody(schema) {
  return function validateBodyMiddleware(req, _res, next) {
    try {
      req.validatedBody = schema.parse(req.body ?? {});
      return next();
    } catch (err) {
      return next(err);
    }
  };
}

export function validateQuery(schema) {
  return function validateQueryMiddleware(req, _res, next) {
    try {
      req.validatedQuery = schema.parse(req.query ?? {});
      return next();
    } catch (err) {
      return next(err);
    }
  };
}

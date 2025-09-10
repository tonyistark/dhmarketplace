import Joi from 'joi';

export const validateApp = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(255).required(),
    description: Joi.string().max(1000),
    category: Joi.string().valid('DMS', 'CRM', 'Finance', 'Service', 'Marketing', 'Analytics', 'Other').required(),
    price_monthly: Joi.number().min(0).precision(2),
    features: Joi.array().items(Joi.string()),
    logo_url: Joi.string().uri(),
    screenshots: Joi.array().items(Joi.string().uri())
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

export const validateReview = (req, res, next) => {
  const schema = Joi.object({
    rating: Joi.number().integer().min(1).max(5).required(),
    comment: Joi.string().max(500)
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

export const validateConnector = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(255).required(),
    description: Joi.string().max(1000),
    type: Joi.string().valid('rest-api', 'webhook', 'database', 'file', 'custom').required(),
    config_schema: Joi.object(),
    template_code: Joi.string(),
    is_public: Joi.boolean()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

export const validateDataProduct = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(255).required(),
    description: Joi.string().max(1000),
    category: Joi.string().valid('Market Intelligence', 'Operations', 'Finance', 'Customer Data', 'Other').required(),
    price_per_call: Joi.number().min(0).precision(4).required(),
    sample_data: Joi.object(),
    schema_definition: Joi.object()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

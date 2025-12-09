const Joi = require("joi");

const sneakerSchema = Joi.object({
  modelName: Joi.string().min(3).required(),
  brand: Joi.string()
    .valid("Nike", "Adidas", "New Balance", "Yeezy", "Jordan")
    .required(),
  size: Joi.number().min(4).max(18).required(),
  retailPrice: Joi.number().min(0).required(),
  resalePrice: Joi.number().min(0).required(),
  releaseDate: Joi.date().optional(),
  isInStock: Joi.boolean().optional(),
  condition: Joi.string()
    .valid("Deadstock", "Near Deadstock", "Used")
    .required(),
});

exports.validateSneaker = (req, res, next) => {
  const { error } = sneakerSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      message: "Validation error",
      details: error.details[0].message,
    });
  }

  next();
};

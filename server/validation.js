const Joi = require('joi')

function validate(schema) {
  return (req, res, next) => {
    const options = { abortEarly: false, allowUnknown: false, stripUnknown: true, convert: true }
    for (const key of ['params', 'query', 'body']) {
      if (!schema[key]) continue
      const { error, value } = schema[key].validate(req[key], options)
      if (error) {
        return res.status(400).json({
          message: 'Validation error',
          details: error.details.map(detail => detail.message)
        })
      }
      req[key] = value
    }
    next()
  }
}

const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required()
})

const productQuerySchema = Joi.object({
  category: Joi.string().trim().allow('').optional()
})

const cartCreateSchema = {
  body: Joi.object({
    id: Joi.number().integer().positive().required(),
    qty: Joi.number().integer().min(1).default(1),
    color: Joi.string().optional()
  })
}

const cartUpdateSchema = {
  params: idParamSchema,
  body: Joi.object({
    qty: Joi.number().integer().min(1).required(),
    color: Joi.string().optional()
  })
}

const authSignupSchema = {
  body: Joi.object({
    username: Joi.string().trim().required(),
    email: Joi.string().trim().email().required(),
    password: Joi.string().required(),
    cell: Joi.string().trim().required()
  })
}

const authLoginSchema = {
  body: Joi.object({
    email: Joi.string().trim().email().required(),
    password: Joi.string().required()
  })
}

const authUpdateSchema = {
  body: Joi.object({
    username: Joi.string().trim().required(),
    email: Joi.string().trim().email().required(),
    address: Joi.string().trim().required(),
    cell: Joi.string().trim().required()
  })
}

const authAddressUpdateSchema = {
  body: Joi.object({
    username: Joi.string().trim().required(),
    address: Joi.string().trim().required(),
    cell: Joi.string().trim().required()
  })
}

const orderCreateSchema = {
  body: Joi.object({
    total: Joi.number().required(),
    cartJson: Joi.string().required(),
    status: Joi.string().trim().required()
  })
}

module.exports = {
  validate,
  idParamSchema,
  productQuerySchema,
  cartCreateSchema,
  cartUpdateSchema,
  authSignupSchema,
  authLoginSchema,
  authUpdateSchema,
  authAddressUpdateSchema,
  orderCreateSchema
}

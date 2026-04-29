const Joi = require("joi");
const joiPwd = require("joi-password-complexity");

//user schema
const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(10).required(),
//   userName: Joi.string().min(5).max(50),
  // lastName: Joi.string().min(3).max(100),
//   mobile: Joi.string().min(11).max(12),
//   studentId: Joi.number().min(1).required(),
//   isMarried: Joi.boolean().required()
});


//password complexity
const complexityOptions = {
  min: 4,
  max: 30,
  lowercase: 1,
  upperCase: 1,
  numeric: 1,
  symbol: 1,
  requirementCount: 2,
};

module.exports.userVal = userSchema;
module.exports.pwdVal = joiPwd(complexityOptions);
const { body } = require("express-validator");

//user
const userValidator = [
  body("userName")
    .isLength({ min: 1 })
    .withMessage("userName is required")
    .isAlphanumeric("en-US", { ignore: "_-" })
    .withMessage("userName must only contain alphanumeric characters, underscores, or hyphens")
    .trim(),
  body("email").isEmail().withMessage("Invalid email!"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long"),
];

module.exports = userValidator;

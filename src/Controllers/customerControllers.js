import { validationResult } from "express-validator";
import { customers } from "../../database/memory.js";

//getCustomers
export const getCustomers = (req, res, next) => {
  try {
    res.json(customers);
  } catch (err) {
    next(err);
  }
};


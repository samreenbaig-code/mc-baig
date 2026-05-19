import Product from '../models/product.model.js';

export const getProducts = async (_req, res, next) => {
  try { res.json(await Product.find({ isActive: true }).sort({ createdAt: -1 })); }
  catch (err) { next(err); }
};

export const createProduct = async (req, res, next) => {
  try { res.status(201).json(await Product.create(req.body)); }
  catch (err) { next(err); }
};

import Contact from '../models/contact.model.js';
import Newsletter from '../models/newsletter.model.js';
import Product from '../models/product.model.js';

export const getDashboardSummary = async (_req, res, next) => {
  try {
    const [contacts, subscribers, products] = await Promise.all([
      Contact.countDocuments(),
      Newsletter.countDocuments(),
      Product.countDocuments(),
    ]);
    res.json({ contacts, subscribers, products });
  } catch (err) { next(err); }
};

import Contact from '../models/contact.model.js';
import { validateEmail } from '../utils/validators.js';

export const submitContact = async (req, res, next) => {
  try {
    const { name, email, message, company } = req.body;
    if (!name || !email || !message || !validateEmail(email)) {
      return res.status(400).json({ message: 'Valid name, email, and message are required.' });
    }
    const entry = await Contact.create({ name, email, message, company });
    res.status(201).json({ message: 'Inquiry received.', id: entry._id });
  } catch (err) { next(err); }
};

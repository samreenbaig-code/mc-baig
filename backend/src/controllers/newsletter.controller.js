import Newsletter from '../models/newsletter.model.js';
import { validateEmail } from '../utils/validators.js';

export const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!validateEmail(email)) return res.status(400).json({ message: 'Invalid email address.' });
    await Newsletter.updateOne({ email }, { email }, { upsert: true });
    res.status(201).json({ message: 'Subscribed successfully.' });
  } catch (err) { next(err); }
};

import mongoose from 'mongoose';
import Contact from '../models/Contact.js';

export async function createContact(req, res, next) {
  try {
    const contact = await Contact.create(req.validatedBody);

    res.status(201).json({
      message: 'Contact message saved successfully',
      contact
    });
  } catch (error) {
    next(error);
  }
}

export async function listContacts(req, res, next) {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();

    res.json({ contacts });
  } catch (error) {
    next(error);
  }
}

export async function deleteContact(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid contact id' });
    }

    const deleted = await Contact.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Contact message not found' });
    }

    res.json({ message: 'Contact message deleted successfully' });
  } catch (error) {
    next(error);
  }
}
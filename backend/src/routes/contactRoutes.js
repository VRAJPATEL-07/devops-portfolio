import { Router } from 'express';
import { createContact, deleteContact, listContacts } from '../controllers/contactController.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { contactSchema } from '../validators/contact.js';

const router = Router();

router.post('/', validateBody(contactSchema), createContact);
router.get('/', requireAuth, listContacts);
router.delete('/:id', requireAuth, deleteContact);

export default router;
import { Router } from 'express';
import { notificationsController } from '../controllers/NotificationsController';

const router = Router();

router.get(
  '/priority',
  (req, res) => void notificationsController.getPriority(req, res),
);

router.get(
  '/',
  (req, res) => void notificationsController.getAll(req, res),
);

router.post(
  '/refresh',
  (req, res) => void notificationsController.refresh(req, res),
);

export { router as notificationsRouter };

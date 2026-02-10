import { Router, Request, Response } from 'express';

const router = Router();

router.post('/login', (req: Request, res: Response) => {
  const { email } = req.body;

  res.json({
    message: 'Login successful',
    email
  });
});


export default router;

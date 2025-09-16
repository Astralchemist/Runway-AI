import { Request, Response } from 'express';

export const getHealth = (req: Request, res: Response) => {
  const healthCheck = {
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  };

  res.status(200).json(healthCheck);
};
import { rateLimit } from 'express-rate-limit';
import { RATE_LIMIT,RATE_WINDOW_MS } from '../../constants/admin/admin.js';

const timeLimit = rateLimit({
  windowMs: RATE_WINDOW_MS,
  limit: RATE_LIMIT,
  message: {
    success: false,
    message: "Too many resend link attempts so try again after 24 hours",
  },
});

export default timeLimit;
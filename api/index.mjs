// Vercel serverless function entry point
import app from '../server.mjs';

// Export app directly - Vercel @vercel/node builder handles Express automatically
export default app;


import { FastifyInstance, FastifyPluginAsync } from 'fastify';
import { ContactMessageSchema } from '../schemas/contact.schema.js';

export const contactRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  // Rate-limiting: maximum 5 contact inquiries per 15 minutes per IP
  fastify.post('/api/contact', {
    config: {
      rateLimit: {
        max: 5,
        timeWindow: '15 minutes',
        errorResponseBuilder: () => ({
          success: false,
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'Too many contact submissions from this IP. Please try again in 15 minutes or reach out via WhatsApp/email.',
          },
        }),
      },
    },
  }, async (request, reply) => {
    // 1. Validate payload against strict Zod schema
    const parseResult = ContactMessageSchema.safeParse(request.body);

    if (!parseResult.success) {
      const formattedErrors = parseResult.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        issue: issue.message,
      }));

      return reply.status(400).send({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'The submitted inquiry payload failed strict input validation.',
          details: formattedErrors,
        },
      });
    }

    const { name, email, message, platform } = parseResult.data;

    // Defense-in-depth: Log metadata safely without storing or leaking unescaped credentials
    fastify.log.info({
      event: 'contact_submission_received',
      platform,
      nameLength: name.length,
      emailDomain: email.split('@')[1] || 'unknown',
      timestamp: new Date().toISOString(),
    });

    // Standard Success Response Envelope
    return reply.status(200).send({
      success: true,
      data: {
        received: true,
        receiptId: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
        message: 'Your message has been received securely. Om Dohe will respond to you shortly.',
      },
      meta: {
        timestamp: Date.now(),
      },
    });
  });

  // Health check endpoint
  fastify.get('/api/health', async () => {
    return {
      success: true,
      data: {
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
      },
    };
  });
};


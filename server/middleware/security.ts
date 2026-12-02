import { FastifyInstance } from 'fastify';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { serverConfig } from '../config/env.js';

/**
 * Registers OWASP defense-in-depth HTTP headers, strict CORS, and rate limiting.
 */
export async function registerSecurityMiddleware(fastify: FastifyInstance): Promise<void> {
  const connectSources = serverConfig.isProduction
    ? ["'self'", 'https://om.dohetechnologies.com']
    : ["'self'", 'https://om.dohetechnologies.com', 'http://127.0.0.1:*', 'http://localhost:*', 'ws://localhost:*'];

  await fastify.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        fontSrc: ["'self'"],
        formAction: ["'none'"],
        frameAncestors: ["'none'"],
        imgSrc: ["'self'", 'data:'],
        objectSrc: ["'none'"],
        scriptSrc: ["'self'"],
        scriptSrcAttr: ["'none'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        connectSrc: connectSources,
        upgradeInsecureRequests: serverConfig.isProduction ? [] : null,
      },
    },
    hsts: {
      maxAge: 63072000,
      includeSubDomains: true,
      preload: true,
    },
    xContentTypeOptions: true,
    xFrameOptions: { action: 'deny' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    crossOriginOpenerPolicy: { policy: 'same-origin' },
    crossOriginResourcePolicy: { policy: 'same-origin' },
  });

  // Disable sensitive browser APIs and remove server leaks on every response
  fastify.addHook('onRequest', async (_request, reply) => {
    reply.header(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()'
    );
    reply.removeHeader('X-Powered-By');
  });

  await fastify.register(cors, {
    origin: (origin, cb) => {
      if (!origin || serverConfig.allowedOrigins.includes(origin)) {
        cb(null, true);
      } else {
        cb(null, false);
      }
    },
    credentials: false,
    methods: ['GET', 'HEAD', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    maxAge: 86400,
  });

  await fastify.register(rateLimit, {
    max: 120,
    timeWindow: '1 minute',
    allowList: ['127.0.0.1', '::1'],
  });
}

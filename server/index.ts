import Fastify, { FastifyError } from 'fastify';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import fastifyStatic from '@fastify/static';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { serverConfig } from './config.js';
import { contactRoutes } from './routes/contact.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fastify = Fastify({
  logger: {
    level: serverConfig.isProduction ? 'info' : 'debug',
  },
  trustProxy: true, // Crucial behind Cloudflare / reverse proxies to prevent IP spoofing
  connectionTimeout: 65000,
  keepAliveTimeout: 65000,
  bodyLimit: 1048576, // 1MB payload limit
});

// 1. Defense-in-depth: Secure HTTP Headers via Helmet
await fastify.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      fontSrc: ["'self'", 'https:', 'data:'],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      imgSrc: ["'self'", 'data:', 'https:'],
      objectSrc: ["'none'"],
      scriptSrc: ["'self'"],
      scriptSrcAttr: ["'none'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      connectSrc: ["'self'", 'https://omdohe.dev', 'http://127.0.0.1:*', 'http://localhost:*'],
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
});

// 2. Mobile-Friendly Cross-Origin Resource Sharing (CORS)
await fastify.register(cors, {
  origin: (origin, cb) => {
    // Allow requests with no origin (e.g. mobile apps, curl, native WebViews) or whitelisted domains
    if (!origin || serverConfig.allowedOrigins.includes(origin)) {
      cb(null, true);
    } else {
      cb(new Error('Blocked by CORS policy'), false);
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Client-Platform', 'X-App-Version'],
  maxAge: 86400, // 24 hours preflight cache to save mobile round-trips
});

// 3. Sliding Window Rate Limiting (General API: 60 req/min)
await fastify.register(rateLimit, {
  max: 60,
  timeWindow: '1 minute',
  allowList: ['127.0.0.1'],
});

// 4. Register API Routes
await fastify.register(contactRoutes);

// 5. Serve client build in production or when dist directory exists
const clientDistPath = path.resolve(__dirname, '../dist');
if (fs.existsSync(clientDistPath)) {
  await fastify.register(fastifyStatic, {
    root: clientDistPath,
    prefix: '/',
    wildcard: false,
  });

  fastify.setNotFoundHandler(async (request, reply) => {
    if (request.raw.url && request.raw.url.startsWith('/api')) {
      return reply.status(404).send({
        success: false,
        error: {
          code: 'ROUTE_NOT_FOUND',
          message: `The requested endpoint ${request.raw.url} does not exist.`,
        },
      });
    }
    return reply.sendFile('index.html');
  });
}

// Global Error Handler enforcing uniform error envelope and masking internal stack traces
fastify.setErrorHandler((error: FastifyError, _request, reply) => {
  fastify.log.error(error);

  const statusCode = error.statusCode || 500;
  const isClientError = statusCode >= 400 && statusCode < 500;

  reply.status(statusCode).send({
    success: false,
    error: {
      code: error.code || (isClientError ? 'CLIENT_ERROR' : 'INTERNAL_SERVER_ERROR'),
      message: isClientError 
        ? error.message 
        : 'An unexpected internal error occurred. Please contact the administrator.',
    },
  });
});

// Start Server
const start = async () => {
  try {
    const address = await fastify.listen({
      port: serverConfig.port,
      host: serverConfig.host,
    });
    fastify.log.info(`[Fastify] Om Dohe Portfolio Server listening at ${address}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();

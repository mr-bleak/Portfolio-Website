import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { serverConfig } from './config/env.js';
import { registerSecurityMiddleware } from './middleware/security.js';
import { healthRoutes } from './routes/health.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fastify = Fastify({
  logger: {
    level: serverConfig.isProduction ? 'warn' : 'info',
    base: null, // Prevent leaking hostname and PID in logs
  },
  trustProxy: serverConfig.trustProxy,
  connectionTimeout: 30000,
  keepAliveTimeout: 30000,
  bodyLimit: 65536,
});

// 1. Register Security Middleware (CSP, Helmet, CORS, Rate Limiting)
await registerSecurityMiddleware(fastify);

// 2. Register API Routes
await fastify.register(healthRoutes);

// 3. Serve Static Frontend Build with Strict Cache & Dotfile Protection
const clientDistPath = path.resolve(__dirname, '../dist');
if (fs.existsSync(clientDistPath)) {
  await fastify.register(fastifyStatic, {
    root: clientDistPath,
    prefix: '/',
    wildcard: false,
    dotfiles: 'deny',
    etag: true,
    lastModified: true,
    setHeaders: (res, filePath) => {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.header('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (filePath.endsWith('.html')) {
        res.header('Cache-Control', 'no-cache');
      } else {
        res.header('Cache-Control', 'public, max-age=604800');
      }
    },
  });

  fastify.setNotFoundHandler(async (request, reply) => {
    const rawUrl = request.raw.url || '';
    const pathname = rawUrl.split('?')[0];

    // Block dotfile / hidden path probes and missing API/asset paths with explicit 404
    if (
      pathname.startsWith('/api') ||
      pathname.startsWith('/assets/') ||
      pathname.includes('/.')
    ) {
      return reply.status(404).send({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Resource not found.',
        },
      });
    }

    reply.header('Cache-Control', 'no-cache');
    return reply.sendFile('index.html');
  });
}

// 4. Sanitized Global Error Handler (Zero Internal Detail or Stack Trace Leakage)
fastify.setErrorHandler((error, _request, reply) => {
  fastify.log.error(error);
  const statusCode =
    typeof (error as { statusCode?: number }).statusCode === 'number'
      ? (error as { statusCode: number }).statusCode
      : 500;

  reply.status(statusCode).send({
    success: false,
    error: {
      code: statusCode >= 400 && statusCode < 500 ? 'BAD_REQUEST' : 'INTERNAL_ERROR',
      message:
        statusCode >= 400 && statusCode < 500
          ? 'The request could not be processed.'
          : 'An unexpected error occurred.',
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
    fastify.log.info(`Portfolio server listening at ${address}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();

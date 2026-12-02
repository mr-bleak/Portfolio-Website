import { FastifyInstance, FastifyPluginAsync } from 'fastify';

/**
 * Minimal health endpoint exposing status without leaking server uptime or host details.
 */
export const healthRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
  fastify.get('/api/health', async (_request, reply) => {
    reply.header('Cache-Control', 'no-store');
    return {
      success: true,
      data: {
        status: 'healthy',
      },
    };
  });
};

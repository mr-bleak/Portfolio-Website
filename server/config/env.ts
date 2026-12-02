export const serverConfig = {
  port: parseInt(process.env.PORT || '5000', 10),
  host: process.env.HOST || '127.0.0.1',
  isProduction: process.env.NODE_ENV === 'production',
  trustProxy: process.env.TRUST_PROXY === 'true',
  allowedOrigins: [
    'https://omdohe.dev',
    'https://www.omdohe.dev',
    ...(process.env.NODE_ENV !== 'production'
      ? [
          'http://localhost:3000',
          'http://127.0.0.1:3000',
          'http://localhost:5000',
          'http://127.0.0.1:5000',
        ]
      : []),
  ],
};

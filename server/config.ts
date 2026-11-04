export const serverConfig = {
  port: parseInt(process.env.PORT || '5000', 10),
  host: process.env.HOST || '0.0.0.0',
  isProduction: process.env.NODE_ENV === 'production',
  allowedOrigins: [
    'https://omdohe.dev',
    'https://www.omdohe.dev',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5000',
    'http://127.0.0.1:5000',
    'capacitor://localhost',
    'https://localhost'
  ],
};


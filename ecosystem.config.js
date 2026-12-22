module.exports = {
  apps: [
    {
      name: 'test-api',
      script: 'server.js',
      cwd: __dirname,
      instances: 1, // data is in memory, so more instances would not share it
      autorestart: true,
      max_memory_restart: '200M',
      env: { NODE_ENV: 'production', PORT: 3000 },
    },
  ],
};


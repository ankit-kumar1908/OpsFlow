module.exports = {
  apps: [
    {
      name: "stockpulse-server",
      script: "npm",
      args: "run dev",
      env: {
        NODE_ENV: "development",
      },
    },
  ],
};

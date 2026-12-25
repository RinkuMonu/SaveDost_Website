const path = require("path");

module.exports = {
  apps: [
    {
      name: "savedost.com",
      script: "npm",
      args: "start",
      cwd: path.resolve(__dirname),
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};


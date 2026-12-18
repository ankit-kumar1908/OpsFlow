# StockPulse API on EC2

This is a development checklist for a private instance. The included PM2 configuration runs the development watcher. Express does not validate Cognito tokens. Keep the API isolated from public traffic.

1. Install Git, Node.js 22, npm and PM2 on the instance. Use an unprivileged account.
2. Clone your repository and enter the server directory.

   ~~~sh
   git clone <repository-url> stockpulse
   cd stockpulse/server
   npm ci
   npx prisma generate
   ~~~

3. Configure PORT and DATABASE_URL following the [setup guide](../README.md#getting-started). Use a private development database with the checked-in migrations applied. Keep credentials outside Git.
4. From the server directory, start and inspect the existing PM2 application.

   ~~~sh
   pm2 start ecosystem.config.js
   pm2 status stockpulse-server
   pm2 logs stockpulse-server
   ~~~

5. Check the root route locally with `curl http://localhost:8000/` if using the example port. This checks HTTP reachability only. Stop the process with `pm2 stop stockpulse-server`.

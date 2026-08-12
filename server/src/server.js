import { app } from './app.js';
import { connectDatabase } from './config/database.js';
import { env, validateEnvironment } from './config/env.js';

validateEnvironment();
await connectDatabase();
app.listen(env.port, () => console.info(`Pathway API listening on http://localhost:${env.port}`));

import './config/envs.config';

import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import express from 'express';

import { envs } from './config/envs.config';
import { exceptionHandler } from './middlewares';
import { AppRoutes } from './routes/app.route';

class Server {
  #app;
  #port;

  constructor() {
    this.#app = express();
    this.#port = envs.PORT;
    this.#initialize();
  }

  #initialize() {
    this.#middlewares();
    this.#routes();
    this.#advancedMiddlewares();
  }

  #middlewares() {
    this.#app.use(cors());
    this.#app.use(helmet());
    this.#app.use(morgan('dev'));
    this.#app.use(express.json());
    this.#app.use(express.urlencoded({ extended: true }));
  }

  #advancedMiddlewares() {
    this.#app.use(exceptionHandler);
  }

  #routes() {
    this.#app.use(AppRoutes.routes);
  }

  start() {
    this.#app.listen(this.#port, () => {
      console.log(`🚀 App running on port ${envs.PORT}`);
    });
  }
}

export default Server;

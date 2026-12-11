import EmberApp from 'ember-strict-application-resolver';
import EmberRouter from '@ember/routing/router';
import Media from '#src/services/media.js';
import ApplicationRoute from './routes/application.js';
import ApplicationTemplate from './templates/application.js';

class Router extends EmberRouter {
  location = 'history';
  rootURL = '/';
}

Router.map(function () {});

export class App extends EmberApp {
  modules = {
    './router': Router,
    './routes/application': ApplicationRoute,
    './services/media': Media,
    './templates/application': ApplicationTemplate,
  };
}

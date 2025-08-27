'use strict';
import {AppConstant} from '../app/utilities/app.constants.mjs';
import fs from 'fs';
/**
 * A class that can return the number 10
 */
export default class Router {
  /**
   * @param  {function} app
   */
  constructor(app) {
    this.app = app;
    this.defineRoute();
  }

  /**
   * Define Routing Rule
   */
  defineRoute() {
    AppConstant.ROUTETYPES.forEach((routeType, routeIndex) => {
      if (routeType === 'api') {
        AppConstant.VERSION.forEach((version, index) => {
          const controllerfile = './../app/backend/' + version +
          '/routes/routes.mjs';
          const controllerFullPath = dirname + '/app/backend/'+version+
          '/routes/routes.mjs';
          fs.access(controllerFullPath, (error) => {
            if (!error) {
              (async () => {
                const {default: ControllerClass} = await import(controllerfile);
                const controllerObj = new ControllerClass(this.app);
                controllerObj.defineRoute(routeType, version);
              })();
            }
          });
        });
      // } else if (routeType === 'admin' || routeType === 'frontend') {
      } else if (routeType === 'frontend') {
        let folderType = 'backend';
        if (routeType === 'frontend') {
          folderType = 'frontend';
        }      
        const controllerfile = './../app/'+folderType+'/'
        + process.env.CURRENTVERSION +
        '/routes/routes.mjs';
        const controllerFullPath = dirname + '/app/'+folderType+'/'
        + process.env.CURRENTVERSION +
        '/routes/routes.mjs';
        fs.access(controllerFullPath, (error) => {
          if (!error) {
            (async () => {
              const {default: ControllerClass} = await import(controllerfile);
              const controllerObj = new ControllerClass(this.app);
              if (routeType === 'frontend') {
                controllerObj.defineRoute(routeType,process.env.CURRENTVERSION);
              } else {
                controllerObj.defineRoute(routeType,
                  process.env.CURRENTVERSION);
              }
            })();
          }
        });
      }
    });
  }
}

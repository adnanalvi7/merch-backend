// Import Modules
import * as dotenv from 'dotenv';
dotenv.config();
console.log(process.env,'uuuuuuuuuuuuuuuuuuuuuuuuu')
import express from 'express';
import config from './config/database.config.js';
import bodyParser from 'body-parser';
import Router from './routes/routes.mjs';
import * as ResponseModule from './app/frontend/v1/common/services/response.mjs';
import passport from 'passport';
import path from 'path';
import cors from 'cors';
import {swaggerDoc} from './swaggerDoc.mjs';
import {AppConstant} from './app/utilities/app.constants.mjs';
import session from 'express-session';
import fs from 'fs';
//import multer from 'multer';
import Sequelize from 'sequelize';
import Cron from "cron";
import PushnotificationController from './app/frontend/v1/modules/pushnotification/pushnotification.controller.mjs';
import formidableMiddleware from 'express-formidable';

import MerchantCustomerController from './app/frontend/v1/modules/merchantCustomer/merchantCustomer.controller.mjs';
import {reactivatedThroughBullQueue}  from './app/frontend/v1/modules/merchantUser/merchantUser.controller.mjs';
import { Server } from "socket.io";


/*const upload = multer({
  dest: '../public/assets',
});*/
/**
 * A class that can return the number 10
 */
export default class App {
  static io;
  /**
   *
   */
  constructor() {
    global.dirname = path.resolve();
    global.socketMap = [];
    const app = express();
    this.app = app;
    this.mongoUrl = config.dbConfig.mongoUrl;
    this.mysqlUrl = config.dbConfig;
    console.log(this.mysqlUrl,'this.mysqlUrl')
    console.log(config.dbConfig,'DB CREDENTIAL')
    this.config();

    this.app.use(formidableMiddleware({ 
      multiples: true,
      uploadDir: dirname+"/public/assets",
    }));

this.app.use(passport.initialize());
this.app.use(passport.session());
this.app.use(session({secret: AppConstant.SESSIONSECRET}));
this.app.use(cors({
origin: '*'
}));

this.app.use(function (req, res, next) {
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
res.setHeader('Access-Control-Allow-Credentials', true);
next();
});



// parse requests of content-type - application/json
/*this.app.use(bodyParser.json());*/
this.app.use(bodyParser.json({ type: 'application/*+json' }))


// parse requests of content-type - application/x-www-form-urlencoded
this.app.use(bodyParser.urlencoded({extended: true}));

// serving static files
this.app.use(express.static(process.env.PUBLICFOLDER));
// Define Middleware
this.app.use((err, req, res, next) => {
if (err.name === 'UnauthorizedError') {
ResponseModule.respError(req, res, err);
}
});

// always invoked
this.app.use((req, res, next) =>{
//create folder if not exist
const dir = dirname+"/public/assets";
if (!fs.existsSync(dir, 777)) {
fs.mkdirSync(dir, {
recursive: true
});
}

if (req.headers && req.headers.hasOwnProperty('language')) {
global.headers = req.headers.language;
}

if(req.fields){
req.body = req.fields;
}else{
req.body = {};
}

next();
});
// define template endgine
this.app.set('view engine', process.env.TEMPLATEENGINE);
// swagger configuration
swaggerDoc(this.app);
// define route
new Router(this.app);
// listen for requests
const httpServer = this.app.listen(AppConstant.APPPORT, () => {
console.log(`PORT ${AppConstant.APPPORT} this port `);
});

//socket connection
 App.io = new Server(httpServer, {
cors: {
origins: AppConstant.FRONTURL
}
});
App.io.on('connection',(socket)=>{
// console.log("Client Connected");
socketMap.push(socket);
for(let socketMapObj of socketMap){
// console.log('Socket Emmit 1');  
// socketMapObj.emit('dataUpdate','adfs 11');
}
});

this.app.get('/socket.io/', (req, res) => {
res.send(1);
});
    this.mysqlSetup();
    this.cronRun(this.app);
    this.language();
    reactivatedThroughBullQueue();

  }

  /**
   *
  */
  config() {
    //this.app.use(upload.any());

  }
 

  emitCustomEvent(message) {
    App.io.emit('customEvent', message);
  }
  /**
   *
   */
  mysqlSetup() {
    console.log(process.env.DB_USER,'DB_USER<<<<<<connect')
     console.log( process.env.DB_PASS,'DB_PASS<<<<<<connect')
      console.log(process.env.DB_HOST,"DB_HOST<<<<<<connect")
      console.log(process.env.DB_PORT,'DB_PORT<<<<<<connect')
      console.log(process.env.DB_NAME,'DB_NAME<<<<<<connect')
    console.log(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASS,'DB CREDENTIAL')
    const sequelize = new Sequelize(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASS, {
      'dialect':'mysql',
      'port':4306
    });
    try {
      sequelize.authenticate();
      console.log('MySQL connected.');
    } catch (error) {
      console.log('MySQL error ::', error);   
      process.exit();   
    }    
  }
  /**
   *@param app
   */
  cronRun(app) {
    /*
    * * * * * *
    | | | | | |
    | | | | | day of week
    | | | | month
    | | | day of month
    | | hour
    | minute
    second ( optional )
    */
    /* let CronJob = Cron.CronJob;
    let DailyDataFetching = new DailyDataFetchingController();
    var job = new CronJob('1 * * * * *', function() {
      console.log('You will see this message every second');
      app.request['cronflag'] = true;

      DailyDataFetching.DailyDataFetchingCron(app.request, app.response);
    }, null, true, 'America/Los_Angeles');
    job.start();
    */
    let CronJob = Cron.CronJob;
    const merchantCustomerController = new MerchantCustomerController();   
    var job3 =  new CronJob('0 8 * * *', () => {   
      merchantCustomerController.delayEmail().then((data) => {})       
    }, null, true, '');
    job3.start();

  }
  static emitCustomEvent(eventName,message) {
    App.io.emit(eventName, message);
  }
  /**
  * Language included here
  */
  language() {
    const en_url = path.resolve( `./app/frontend/v1/common/translate/en.json`);
    global.en_language_obj = fs.readFileSync(en_url, 'utf8');
  }
}

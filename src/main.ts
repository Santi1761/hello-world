import { bootstrapApplication } from '@angular/platform-browser';

import { appConfig } from './app/app.config';

import { App } from './app/app.component';

import { Amplify } from 'aws-amplify';



Amplify.configure({

  Auth: {

    Cognito: {

      userPoolId: 'us-east-1_reS2vJW8m',

      userPoolClientId: '7ti0mpr40gd6asu27ndi0j5feb',

    }

  }

});



bootstrapApplication(App, appConfig)

  .catch((err) => console.error(err));

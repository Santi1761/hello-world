import { Component, signal } from '@angular/core';
import { AmplifyAuthenticatorModule } from '@aws-amplify/ui-angular';
import { signOut } from 'aws-amplify/auth';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AmplifyAuthenticatorModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hello-world');


  async signOut() {
    await signOut();
  }
}

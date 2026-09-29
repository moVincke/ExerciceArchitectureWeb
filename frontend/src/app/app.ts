import {Component} from '@angular/core';
import {MatSidenavModule} from '@angular/material/sidenav';
import {Header} from '../layout/header/header';
import {Footer} from '../layout/footer/footer';
import {Sidenav} from '../layout/sidenav/sidenav';
import {Content} from '../layout/content/content';

@Component({
  imports: [
    MatSidenavModule,
    Header,
    Footer,
    Sidenav,
    Content
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

}

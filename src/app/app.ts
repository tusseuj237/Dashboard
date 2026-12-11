import { Component, signal } from '@angular/core';
import { MenuNavigation } from './components/menu-navigation/menu-navigation';
import { Dashboard } from './page/dashboard/dashboard';



@Component({
  
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl:'./app.css',
  imports:[MenuNavigation,Dashboard]
})
export class App {
  
}

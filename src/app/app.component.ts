import {Component} from '@angular/core';

import {HeaderComponent} from './header/header.component';
import {RouterOutlet} from "@angular/router";
import {Day2ControlFlowComponent} from "./day2-control-flow/day2-control-flow.component";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [HeaderComponent, RouterOutlet, Day2ControlFlowComponent],
})
export class AppComponent {}



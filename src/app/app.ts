import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Layaut } from './pages/layaut/layaut';
import { DashboardComponent } from "./pages/dashboard/dashboard";
import { Home } from "./pages/home/home";
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Layaut, DashboardComponent, Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('G7');
}

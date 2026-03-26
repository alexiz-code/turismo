import { Component } from '@angular/core';
import { RouterOutlet} from '@angular/router';
import { RouterLinkActive } from '@angular/router';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-layaut',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layaut.html',
  styleUrl: './layaut.css',
})
export class Layaut {}




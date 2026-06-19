import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Route, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  constructor(private router: Router) {}

  goToPractice() {
    console.log('Start Practicing clicked');
    this.router.navigate(['practice'])
  }
}

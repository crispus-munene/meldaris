import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [FormsModule, NgIf],
  standalone: true,
})
export class App {
  email = '';
  submitted = false;

  notify() {
    if (this.email.trim()) {
      this.submitted = true;
    }
  }
}

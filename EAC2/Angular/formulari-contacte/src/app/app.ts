import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, MatInputModule, MatButtonModule, MatFormFieldModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('formulari-contacte');
  contactForm = new FormGroup({
    nom: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    telefon: new FormControl(''),
    missatge: new FormControl('')
  });
  onSubmit() {
    if (this.contactForm.valid) {
      alert('Formulari enviat correctament!');
      console.log(this.contactForm.value);
      this.contactForm.reset();
    } else {
      alert('Si us plau, ompliu tots els camps requerits correctament.');
      this.contactForm.markAllAsTouched();
    }
  }
}

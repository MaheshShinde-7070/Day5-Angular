import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css'
})
export class TemplateFormComponent {

  student = {
    name: '',
    email: '',
    age: '',
    course: '',
    password: ''
  };

  submitForm(form: any) {

    if (form.valid) {
      console.log('Form Submitted:', this.student);
      alert('Registration successful!');
    } else {
      alert('Please fill all required fields correctly.');
    }

  }
}
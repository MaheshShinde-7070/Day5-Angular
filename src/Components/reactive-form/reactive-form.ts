import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';



function passwordStrengthValidator(control: AbstractControl) {

  const password = control.value;

  if (!password) {
    return null;
  }

  const hasUppercase = /[A-Z]/.test(password);

  const hasNumber = /[0-9]/.test(password);

  if (!hasUppercase || !hasNumber) {
    return {
      passwordStrength: true
    };
  }

  return null;
}


@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {

  registerForm = new FormGroup({

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      passwordStrengthValidator
    ])

  });
  submitForm(){
    if(this.registerForm.valid){
      console.log("Form Submitted Successfully");
      console.log(this.registerForm.value);

    }else{
      console.log("Form is Invalid");
      this.registerForm.markAllAsTouched();
    }
  }

}
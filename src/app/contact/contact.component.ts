import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    message: ''
  };

  formSubmitted = false;

  socialLinks = [
    { name: 'LinkedIn', icon: 'bi-linkedin', url: 'https://linkedin.com/company/ninjatech', color: '#0077b5' },
    { name: 'Twitter', icon: 'bi-twitter-x', url: 'https://twitter.com/ninjatech', color: '#000000' },
    { name: 'Facebook', icon: 'bi-facebook', url: 'https://facebook.com/ninjatech', color: '#1877f2' },
    { name: 'Instagram', icon: 'bi-instagram', url: 'https://instagram.com/ninjatech', color: '#e4405f' },
    { name: 'GitHub', icon: 'bi-github', url: 'https://github.com/ninjatech', color: '#333333' }
  ];

  contactInfo = [
    { icon: 'bi-geo-alt', title: 'Address', value: '123 Innovation Drive, Palo Alto, CA 94301' },
    { icon: 'bi-telephone', title: 'Phone', value: '+1 (650) 555-0123' },
    { icon: 'bi-envelope', title: 'Email', value: 'info@ninjatech.com' },
    { icon: 'bi-clock', title: 'Hours', value: 'Mon - Fri: 9:00 AM - 6:00 PM PST' }
  ];

  onSubmit(): void {
    if (this.contactForm.name && this.contactForm.email && this.contactForm.message) {
      this.formSubmitted = true;
      // In a real application, you would send this to a backend service
      console.log('Form submitted:', this.contactForm);
      
      // Reset form after submission
      setTimeout(() => {
        this.contactForm = { name: '', email: '', message: '' };
        this.formSubmitted = false;
      }, 5000);
    }
  }

  resetForm(): void {
    this.contactForm = { name: '', email: '', message: '' };
    this.formSubmitted = false;
  }
}
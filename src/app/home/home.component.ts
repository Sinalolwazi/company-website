import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  companyInfo = {
    name: 'NinjaTech Solutions',
    founded: 2018,
    headquarters: 'Palo Alto, California',
    mission: 'To empower businesses with cutting-edge technology solutions that drive innovation, efficiency, and sustainable growth in the digital age.',
    vision: 'To be the global leader in transformative technology solutions, creating a future where every business can harness the power of digital innovation.',
    tagline: 'Innovating Tomorrow, Today'
  };

  stats = [
    { number: '500+', label: 'Clients Worldwide' },
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Team Members' },
    { number: '99%', label: 'Client Satisfaction' }
  ];

  features = [
    {
      icon: 'bi-rocket-takeoff',
      title: 'Innovation First',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions.'
    },
    {
      icon: 'bi-people',
      title: 'Client Focused',
      description: 'Your success is our priority. We work closely with you every step.'
    },
    {
      icon: 'bi-shield-check',
      title: 'Quality Assured',
      description: 'Rigorous testing and quality control ensure reliable solutions.'
    },
    {
      icon: 'bi-graph-up-arrow',
      title: 'Scalable Solutions',
      description: 'Our solutions grow with your business needs and requirements.'
    }
  ];
}
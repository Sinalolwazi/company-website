import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent {
  companyHistory = `NinjaTech Solutions was founded in 2018 in Palo Alto, California, by a group of passionate technologists who shared a common vision: to make cutting-edge technology accessible to businesses of all sizes. What started as a small team of five has grown into a thriving company with over 50 talented professionals serving clients worldwide.

Our journey began with a focus on custom software development, but we quickly expanded our capabilities to include cloud solutions, AI integration, and digital transformation consulting. Today, we are proud to have helped over 500 businesses across various industries achieve their digital goals.`;

  values = [
    {
      icon: 'bi-lightbulb',
      title: 'Innovation',
      description: 'We embrace creativity and continuously push boundaries to find better solutions.'
    },
    {
      icon: 'bi-hand-thumbs-up',
      title: 'Integrity',
      description: 'We operate with honesty, transparency, and ethical practices in everything we do.'
    },
    {
      icon: 'bi-people-fill',
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and building strong partnerships.'
    },
    {
      icon: 'bi-trophy',
      title: 'Excellence',
      description: 'We strive for the highest quality in our work and continuous improvement.'
    },
    {
      icon: 'bi-heart',
      title: 'Customer Success',
      description: 'Our clients success is our success. We go above and beyond to deliver results.'
    },
    {
      icon: 'bi-globe',
      title: 'Sustainability',
      description: 'We are committed to creating solutions that are environmentally responsible.'
    }
  ];

  team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop',
      bio: 'Former Google engineer with 15+ years in tech leadership.'
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
      bio: 'Expert in cloud architecture and AI with multiple patents.'
    },
    {
      name: 'Emily Watson',
      role: 'VP of Engineering',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop',
      bio: 'Full-stack developer passionate about building scalable systems.'
    },
    {
      name: 'David Kim',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      bio: 'Award-winning designer focused on user-centered experiences.'
    }
  ];

  goals = [
    {
      title: 'Expand Global Reach',
      description: 'Open new offices in Europe and Asia by 2025 to better serve our international clients.'
    },
    {
      title: 'AI Innovation Hub',
      description: 'Launch a dedicated AI research center to develop next-generation solutions.'
    },
    {
      title: 'Sustainability Initiative',
      description: 'Achieve carbon neutrality by 2026 and help clients reduce their environmental impact.'
    },
    {
      title: 'Talent Development',
      description: 'Train 1000+ developers through our internship and mentorship programs.'
    }
  ];

  milestones = [
    { year: 2018, event: 'Company founded in Palo Alto, CA' },
    { year: 2019, event: 'Reached 100 clients milestone' },
    { year: 2020, event: 'Expanded team to 25 members' },
    { year: 2021, event: 'Launched AI consulting services' },
    { year: 2022, event: 'Opened second office in New York' },
    { year: 2023, event: 'Achieved 500+ clients worldwide' },
    { year: 2024, event: 'Team grew to 50+ professionals' }
  ];
}
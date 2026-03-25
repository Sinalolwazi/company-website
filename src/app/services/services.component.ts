import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services = [
    {
      icon: 'bi-code-slash',
      title: 'Custom Software Development',
      description: 'We build tailor-made software solutions designed to meet your specific business requirements. From web applications to enterprise systems, our team delivers robust, scalable, and maintainable code.',
      features: ['Web Application Development', 'Mobile App Development', 'API Development & Integration', 'Legacy System Modernization']
    },
    {
      icon: 'bi-cloud',
      title: 'Cloud Solutions',
      description: 'Leverage the power of cloud computing with our comprehensive cloud services. We help businesses migrate, optimize, and manage their cloud infrastructure for maximum efficiency and cost savings.',
      features: ['AWS & Azure Deployment', 'Cloud Migration Strategy', 'DevOps & CI/CD', 'Cloud Security & Compliance']
    },
    {
      icon: 'bi-robot',
      title: 'AI & Machine Learning',
      description: 'Transform your business with artificial intelligence. Our AI solutions help automate processes, gain insights from data, and create intelligent applications that drive innovation.',
      features: ['Predictive Analytics', 'Natural Language Processing', 'Computer Vision', 'AI-Powered Automation']
    },
    {
      icon: 'bi-graph-up',
      title: 'Data Analytics',
      description: 'Turn your data into actionable insights. Our data analytics services help you understand trends, make informed decisions, and uncover opportunities for growth.',
      features: ['Business Intelligence', 'Data Visualization', 'Big Data Processing', 'Real-time Analytics']
    },
    {
      icon: 'bi-shield-lock',
      title: 'Cybersecurity',
      description: 'Protect your digital assets with our comprehensive cybersecurity services. We identify vulnerabilities, implement security measures, and ensure compliance with industry standards.',
      features: ['Security Assessment', 'Penetration Testing', 'Security Operations Center', 'Compliance Management']
    },
    {
      icon: 'bi-gear',
      title: 'IT Consulting',
      description: 'Navigate the complex technology landscape with expert guidance. Our consultants help you develop IT strategies, optimize processes, and align technology with business goals.',
      features: ['Digital Transformation', 'Technology Strategy', 'Process Optimization', 'Vendor Selection']
    }
  ];

  processSteps = [
    { step: 1, title: 'Discovery', description: 'We analyze your needs and define project scope' },
    { step: 2, title: 'Planning', description: 'We create a detailed roadmap and timeline' },
    { step: 3, title: 'Development', description: 'Our team builds your solution iteratively' },
    { step: 4, title: 'Testing', description: 'Rigorous QA ensures quality and reliability' },
    { step: 5, title: 'Deployment', description: 'We launch your solution smoothly' },
    { step: 6, title: 'Support', description: 'Ongoing maintenance and optimization' }
  ];
}
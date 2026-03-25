import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService, Product } from '../cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  products: Product[] = [
    {
      id: 1,
      name: 'CloudSync Pro',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop',
      shortDescription: 'Enterprise cloud synchronization platform for seamless data management.',
      fullDescription: 'CloudSync Pro is our flagship cloud synchronization platform designed for enterprise clients. It offers real-time data synchronization across multiple locations, advanced security features including end-to-end encryption, and seamless integration with popular cloud providers. With CloudSync Pro, your team can collaborate efficiently while maintaining data integrity and security. Features include automatic backup, version control, and a powerful admin dashboard for monitoring and managing sync operations.'
    },
    {
      id: 2,
      name: 'DataViz Analytics',
      price: 449.99,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      shortDescription: 'Powerful business intelligence and data visualization tool.',
      fullDescription: 'DataViz Analytics transforms complex data into actionable insights through stunning visualizations. This comprehensive BI tool supports over 50 chart types, real-time data streaming, and advanced predictive analytics powered by machine learning. Connect to any data source, create interactive dashboards, and share insights with your team. DataViz Analytics includes built-in ETL capabilities, scheduled reporting, and mobile-responsive designs for on-the-go access.'
    },
    {
      id: 3,
      name: 'SecureGuard Suite',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop',
      shortDescription: 'Comprehensive cybersecurity solution for modern businesses.',
      fullDescription: 'SecureGuard Suite provides all-in-one cybersecurity protection for businesses of all sizes. It includes advanced threat detection, real-time monitoring, firewall management, and automated incident response. The suite features AI-powered malware detection, phishing protection, and compliance management tools for GDPR, HIPAA, and SOC 2. With 24/7 monitoring and a dedicated security team, SecureGuard Suite ensures your business stays protected against evolving cyber threats.'
    },
    {
      id: 4,
      name: 'AutoFlow Engine',
      price: 349.99,
      image: 'https://images.unsplash.com/photo-1518432031357-d6fc5a31c1f8?w=400&h=300&fit=crop',
      shortDescription: 'Intelligent workflow automation for streamlined operations.',
      fullDescription: 'AutoFlow Engine revolutionizes business process automation with its intuitive drag-and-drop interface and powerful AI capabilities. Automate repetitive tasks, create complex workflows, and integrate with 200+ popular business applications. Features include conditional logic, scheduled triggers, approval workflows, and detailed analytics. AutoFlow Engine helps organizations reduce manual work by up to 80%, freeing teams to focus on strategic initiatives.'
    },
    {
      id: 5,
      name: 'DevOps Toolkit',
      price: 599.99,
      image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=300&fit=crop',
      shortDescription: 'Complete DevOps solution for continuous integration and deployment.',
      fullDescription: 'DevOps Toolkit is a comprehensive platform for modern software development teams. It includes CI/CD pipelines, container orchestration, infrastructure as code, and monitoring capabilities. Built on Kubernetes, it supports microservices architecture, auto-scaling, and blue-green deployments. The toolkit integrates with Git repositories, provides real-time build logs, and offers advanced testing automation. Perfect for teams looking to accelerate their software delivery lifecycle.'
    },
    {
      id: 6,
      name: 'AI Assistant Pro',
      price: 799.99,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
      shortDescription: 'Advanced AI-powered virtual assistant for business automation.',
      fullDescription: 'AI Assistant Pro brings the power of artificial intelligence to your business operations. This advanced virtual assistant can handle customer inquiries, schedule meetings, generate reports, and automate complex tasks using natural language processing. It learns from your business data to provide increasingly accurate responses and recommendations. Features include multi-language support, sentiment analysis, and seamless integration with CRM and ERP systems.'
    }
  ];

  addedToCart: number | null = null;

  constructor(private cartService: CartService) {}

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedToCart = product.id;
    setTimeout(() => {
      this.addedToCart = null;
    }, 2000);
  }
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
  blogPosts = [
    {
      id: 1,
      title: 'The Future of AI in Enterprise: Trends to Watch in 2024',
      category: 'Industry News',
      author: 'Sarah Chen',
      date: 'January 15, 2024',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
      excerpt: 'Artificial Intelligence is transforming the enterprise landscape at an unprecedented pace. From automated decision-making to predictive analytics, businesses are leveraging AI to gain competitive advantages.',
      content: `The enterprise AI market is experiencing explosive growth, with organizations across industries recognizing the transformative potential of artificial intelligence. As we move through 2024, several key trends are shaping how businesses adopt and implement AI technologies.

**1. Generative AI Goes Mainstream**
The rise of large language models and generative AI has opened new possibilities for content creation, customer service, and knowledge management. Enterprises are now integrating tools like GPT-4 into their workflows, automating tasks that previously required human creativity.

**2. AI-Powered Automation**
Robotic Process Automation (RPA) combined with AI is enabling hyper-automation. Businesses are automating complex workflows, reducing operational costs, and improving accuracy across finance, HR, and operations.

**3. Responsible AI and Governance**
With great power comes great responsibility. Organizations are establishing AI ethics committees, implementing governance frameworks, and ensuring their AI systems are fair, transparent, and accountable.

**4. Edge AI and IoT Integration**
Processing AI workloads at the edge is becoming increasingly important. This enables real-time decision-making for applications in manufacturing, healthcare, and autonomous systems.

**5. AI Democratization**
Low-code and no-code AI platforms are making artificial intelligence accessible to non-technical users. Business analysts and domain experts can now build and deploy AI models without deep programming knowledge.

The future of enterprise AI is bright, but success requires strategic planning, investment in talent, and a commitment to ethical implementation. Organizations that embrace these trends will be well-positioned to thrive in the AI-driven economy.`,
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Digital Transformation Success Story: How TechCorp Increased Efficiency by 40%',
      category: 'Case Study',
      author: 'Michael Rodriguez',
      date: 'February 28, 2024',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      excerpt: 'Learn how NinjaTech Solutions helped TechCorp modernize their legacy systems, resulting in dramatic improvements in operational efficiency and customer satisfaction.',
      content: `TechCorp, a mid-sized manufacturing company with over 500 employees, was struggling with outdated legacy systems that were hindering growth and causing operational inefficiencies. When they approached NinjaTech Solutions, they were spending countless hours on manual processes and facing frequent system downtime.

**The Challenge**
TechCorp's existing IT infrastructure was a patchwork of systems accumulated over two decades. Key challenges included:
- Manual data entry causing errors and delays
- Siloed systems preventing data sharing
- Limited visibility into operations
- High maintenance costs for legacy systems
- Inability to scale with business growth

**Our Approach**
NinjaTech Solutions implemented a comprehensive digital transformation strategy:

**Phase 1: Assessment and Planning**
We conducted a thorough analysis of existing systems, identified pain points, and developed a roadmap for modernization.

**Phase 2: Cloud Migration**
We migrated TechCorp's on-premise infrastructure to AWS, improving reliability and scalability while reducing costs by 30%.

**Phase 3: Process Automation**
We implemented automated workflows using our proprietary automation platform, eliminating 75% of manual data entry tasks.

**Phase 4: Data Integration**
We built a unified data platform that connected all business systems, enabling real-time reporting and analytics.

**The Results**
After 18 months of implementation, TechCorp achieved remarkable results:
- 40% increase in operational efficiency
- 60% reduction in processing time for key workflows
- 99.9% system uptime
- 35% reduction in IT costs
- 25% improvement in customer satisfaction scores

**Client Testimonial**
*"Working with NinjaTech Solutions transformed our business. Their expertise in digital transformation helped us modernize our operations and position ourselves for future growth. The ROI exceeded our expectations."* - James Wilson, CTO, TechCorp

This case study demonstrates the power of strategic digital transformation. By combining cloud migration, automation, and data integration, we helped TechCorp achieve breakthrough results.`,
      readTime: '7 min read'
    }
  ];

  expandedPost: number | null = null;

  toggleExpand(postId: number): void {
    this.expandedPost = this.expandedPost === postId ? null : postId;
  }
}
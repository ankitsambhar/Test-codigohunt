interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  views: number;
  likes: number;
  published: boolean;
}

const STORAGE_KEY = 'blogPosts';
const SIMULATED_DELAY = 500;

const delay = () => new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY));

const getPostsFromStorage = (): BlogPost[] => {
  const savedPosts = localStorage.getItem(STORAGE_KEY);
  if (savedPosts) {
    try {
      return JSON.parse(savedPosts);
    } catch (error) {
      console.error('Error parsing saved posts:', error);
      return [];
    }
  }
  return [];
};

const savePostsToStorage = (posts: BlogPost[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

export const fetchPosts = async (): Promise<BlogPost[]> => {
  await delay();
  return getPostsFromStorage();
};

export const createPost = async (postData: Omit<BlogPost, 'id' | 'views' | 'likes'>): Promise<BlogPost> => {
  await delay();

  const posts = getPostsFromStorage();
  const newPost: BlogPost = {
    ...postData,
    id: Date.now().toString(),
    views: 0,
    likes: 0,
  };

  const updatedPosts = [...posts, newPost];
  savePostsToStorage(updatedPosts);

  return newPost;
};

export const updatePost = async (id: string, postData: Partial<BlogPost>): Promise<BlogPost | null> => {
  await delay();

  const posts = getPostsFromStorage();
  const postIndex = posts.findIndex(p => p.id === id);

  if (postIndex === -1) {
    return null;
  }

  const updatedPost = { ...posts[postIndex], ...postData };
  posts[postIndex] = updatedPost;
  savePostsToStorage(posts);

  return updatedPost;
};

export const deletePost = async (id: string): Promise<boolean> => {
  await delay();

  const posts = getPostsFromStorage();
  const filteredPosts = posts.filter(p => p.id !== id);

  if (filteredPosts.length === posts.length) {
    return false;
  }

  savePostsToStorage(filteredPosts);
  return true;
};

export const updatePostViewsAndLikes = async (
  id: string,
  newViews: number,
  newLikes: number
): Promise<BlogPost | null> => {
  await delay();

  const posts = getPostsFromStorage();
  const postIndex = posts.findIndex(p => p.id === id);

  if (postIndex === -1) {
    return null;
  }

  posts[postIndex] = {
    ...posts[postIndex],
    views: newViews,
    likes: newLikes,
  };

  savePostsToStorage(posts);
  return posts[postIndex];
};

export const initializeSamplePosts = (): BlogPost[] => {
  const samplePosts: BlogPost[] = [
    {
      id: '1',
      title: 'The Future of DevOps: Trends and Predictions for 2025',
      slug: 'future-of-devops-2025',
      excerpt: 'Explore the emerging trends in DevOps that will shape the software development landscape in 2025, including AI-driven automation, GitOps, and platform engineering.',
      content: `
        <h2>Introduction</h2>
        <p>DevOps has revolutionized how we build, deploy, and maintain software applications. As we look toward 2025, several emerging trends are set to reshape the DevOps landscape even further.</p>

        <h2>1. AI-Driven Automation</h2>
        <p>Artificial Intelligence is becoming increasingly integrated into DevOps workflows. From predictive analytics for system failures to automated code reviews and intelligent deployment strategies, AI is making DevOps more efficient and reliable.</p>

        <h3>Key Benefits:</h3>
        <ul>
          <li>Predictive maintenance and failure prevention</li>
          <li>Automated code quality assessment</li>
          <li>Intelligent resource allocation</li>
          <li>Enhanced security threat detection</li>
        </ul>

        <h2>2. GitOps and Infrastructure as Code</h2>
        <p>GitOps is gaining momentum as the preferred approach for managing infrastructure and applications. By treating infrastructure as code and using Git as the single source of truth, teams can achieve better consistency, auditability, and collaboration.</p>

        <h2>3. Platform Engineering</h2>
        <p>Platform engineering is emerging as a discipline that focuses on building internal developer platforms. These platforms abstract away infrastructure complexity and provide developers with self-service capabilities.</p>

        <h2>4. Enhanced Security Integration</h2>
        <p>Security is becoming more deeply integrated into the DevOps pipeline. DevSecOps practices are evolving to include automated security testing, compliance checking, and vulnerability management throughout the development lifecycle.</p>

        <h2>Conclusion</h2>
        <p>The future of DevOps is bright, with exciting developments in automation, security, and developer experience. Organizations that embrace these trends will be better positioned to deliver high-quality software faster and more reliably.</p>
      `,
      author: 'Ankit Sharma',
      date: '2024-12-20',
      category: 'DevOps',
      tags: ['DevOps', 'Automation', 'AI', 'GitOps', 'Platform Engineering'],
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800',
      views: 1250,
      likes: 89,
      published: true,
    },
    {
      id: '2',
      title: 'AWS Cost Optimization: 10 Proven Strategies to Reduce Your Cloud Bill',
      slug: 'aws-cost-optimization-strategies',
      excerpt: 'Learn practical strategies to optimize your AWS costs without compromising performance. From right-sizing instances to leveraging spot instances and reserved capacity.',
      content: `
        <h2>Introduction</h2>
        <p>Cloud costs can quickly spiral out of control if not properly managed. This comprehensive guide covers proven strategies to optimize your AWS spending while maintaining performance and reliability.</p>

        <h2>1. Right-Sizing Your Instances</h2>
        <p>One of the most effective ways to reduce costs is to ensure your EC2 instances are properly sized for your workloads. Use AWS CloudWatch metrics to analyze CPU, memory, and network utilization.</p>

        <h2>2. Leverage Reserved Instances and Savings Plans</h2>
        <p>For predictable workloads, Reserved Instances and Savings Plans can provide significant cost savings compared to On-Demand pricing.</p>

        <h2>3. Implement Auto Scaling</h2>
        <p>Auto Scaling ensures you only pay for the resources you need when you need them. Configure scaling policies based on demand patterns.</p>

        <h2>4. Use Spot Instances for Fault-Tolerant Workloads</h2>
        <p>Spot Instances can provide up to 90% cost savings for workloads that can tolerate interruptions.</p>

        <h2>5. Optimize Storage Costs</h2>
        <p>Implement lifecycle policies for S3, use appropriate storage classes, and regularly clean up unused EBS volumes and snapshots.</p>

        <h2>Conclusion</h2>
        <p>Cost optimization is an ongoing process that requires regular monitoring and adjustment. Implement these strategies gradually and measure their impact on your AWS bill.</p>
      `,
      author: 'Akshay Gupta',
      date: '2024-12-18',
      category: 'Cloud Computing',
      tags: ['AWS', 'Cost Optimization', 'Cloud', 'FinOps'],
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
      views: 2100,
      likes: 156,
      published: true,
    },
    {
      id: '3',
      title: 'Implementing Zero Trust Security in Modern Applications',
      slug: 'zero-trust-security-implementation',
      excerpt: 'A comprehensive guide to implementing Zero Trust security architecture in your applications, covering identity verification, least privilege access, and continuous monitoring.',
      content: `
        <h2>Introduction</h2>
        <p>Zero Trust security is a strategic approach to cybersecurity that secures an organization by eliminating trust from the organization's network architecture and requiring verification for every person and device trying to access resources.</p>

        <h2>Core Principles</h2>
        <p>The Zero Trust model is built on three core principles:</p>
        <ul>
          <li><strong>Never trust, always verify:</strong> Every user and device must be authenticated and authorized</li>
          <li><strong>Least privilege access:</strong> Users should only have access to what they absolutely need</li>
          <li><strong>Assume breach:</strong> Design systems assuming that attackers are already inside</li>
        </ul>

        <h2>Implementation Strategy</h2>
        <p>Implementing Zero Trust requires a comprehensive approach that includes identity management, network segmentation, and continuous monitoring.</p>

        <h2>Benefits</h2>
        <p>Organizations that implement Zero Trust see significant improvements in their security posture, including reduced risk of data breaches and better compliance with regulatory requirements.</p>
      `,
      author: 'Vaibhav Patidar',
      date: '2024-12-15',
      category: 'Cybersecurity',
      tags: ['Security', 'Zero Trust', 'Identity Management', 'DevSecOps'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
      views: 890,
      likes: 67,
      published: true,
    },
  ];

  savePostsToStorage(samplePosts);
  return samplePosts;
};

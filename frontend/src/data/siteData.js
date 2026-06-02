export const heroStats = [
  { label: 'Cloud Services', value: '11+' },
  { label: 'DevOps Tools', value: '7+' },
  { label: 'Deployments', value: '10+' }
];

export const socialLinks = {
  github: 'https://github.com/VRAJPATEL-07',
  linkedin: 'https://www.linkedin.com/in/vraj-patel-056081294/',
  resume: '/Vraj_Patel_Resume.pdf',
  email: 'mailto:vraj.patell2105@gmail.com'
};

export const skillGroups = [
  {
    title: 'Cloud',
    accent: 'from-amber-500/20 to-orange-500/10',
    items: ['AWS EC2', 'S3', 'IAM', 'VPC', 'Lambda', 'API Gateway', 'CloudFront', 'DynamoDB', 'CloudWatch', 'ALB', 'Auto Scaling']
  },
  {
    title: 'DevOps',
    accent: 'from-sky-500/20 to-blue-500/10',
    items: ['Docker', 'CI/CD', 'GitHub Actions', 'Linux', 'Git', 'Nginx']
  },
  {
    title: 'Programming',
    accent: 'from-cyan-500/20 to-indigo-500/10',
    items: ['Python', 'Java', 'C++', 'JavaScript']
  },
  {
    title: 'Web',
    accent: 'from-emerald-500/20 to-teal-500/10',
    items: ['React', 'Node.js', 'Express.js']
  },
  {
    title: 'Database',
    accent: 'from-violet-500/20 to-fuchsia-500/10',
    items: ['MongoDB', 'SQL']
  }
];

export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    description: 'Core AWS concepts, billing, security, networking, and cloud economics.',
    year: '2024'
  },
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    description: 'Foundational understanding of AWS services, cloud architecture, and operations.',
    year: '2024'
  },
  {
    title: 'AWS Academy Cloud Developing',
    issuer: 'AWS Academy',
    description: 'Hands-on cloud application development with deployment and monitoring practices.',
    year: '2025'
  },
  {
    title: 'NPTEL Cloud Computing',
    issuer: 'NPTEL',
    description: 'Elite certification with Top 5% distinction in cloud computing.',
    year: '2024'
  },
  {
    title: 'NPTEL DBMS',
    issuer: 'NPTEL',
    description: 'Database design, normalization, transactions, and query processing.',
    year: '2024'
  }
];

export const projects = [
  {
    title: 'AWS 3-Tier Architecture Deployment',
    description: 'Designed and deployed a resilient 3-tier AWS stack with HA networking, auto-scaling, centralized logging, and Nginx-based traffic handling.',
    githubUrl: 'https://github.com/VRAJPATEL-07/swarnaveda-aws-3tier-architecture',
    liveUrl: '#contact',
    features: ['EC2', 'ALB', 'Auto Scaling', 'VPC', 'CloudWatch', 'Nginx'],
    diagram: ['Users', 'ALB', 'Auto Scaling EC2', 'App Layer', 'CloudWatch'],
    label: 'Infrastructure'
  },
  {
    title: 'Dockerized Python Application with CI/CD',
    description: 'Built a containerized Python application with automated testing and deployment via GitHub Actions, producing reliable release pipelines.',
    githubUrl: 'https://github.com/VRAJPATEL-07/docker-flask-app',
    liveUrl: '#contact',
    features: ['Docker', 'GitHub Actions', 'CI/CD', 'Linux'],
    diagram: ['Git Push', 'GitHub Actions', 'Docker Image', 'Registry', 'Linux Runtime'],
    label: 'Automation'
  },
  {
    title: 'Serverless Notes API',
    description: 'Serverless notes platform using AWS Lambda, API Gateway, DynamoDB, and CloudWatch for elastic, low-maintenance API delivery.',
    githubUrl: 'https://github.com/VRAJPATEL-07/aws-serverless-notes-api',
    liveUrl: '#contact',
    features: ['Lambda', 'API Gateway', 'DynamoDB', 'CloudWatch'],
    diagram: ['Client', 'API Gateway', 'Lambda', 'DynamoDB', 'CloudWatch'],
    label: 'Serverless'
  },
  {
    title: 'Static Website Hosting with S3 & CloudFront',
    description: 'Delivered a globally cached static hosting solution with HTTPS, CDN acceleration, and durable S3 origin storage.',
    githubUrl: 'https://github.com/VRAJPATEL-07/aws-static-website-hosting-s3-cloudfront',
    liveUrl: '#contact',
    features: ['S3', 'CloudFront', 'HTTPS'],
    diagram: ['Browser', 'CloudFront', 'S3 Origin', 'HTTPS'],
    label: 'Delivery'
  },
  {
    title: 'AI Powered Grievance Resolution Verifier',
    description: 'Built a Node and Express solution integrating Twilio, Google Speech-to-Text, and Gemini AI for intelligent message verification workflows.',
    githubUrl: 'https://github.com/VRAJPATEL-07/TARK_SHAASHTRA',
    liveUrl: '#contact',
    features: ['Node.js', 'Express', 'Twilio', 'Google Speech-to-Text', 'Gemini AI'],
    diagram: ['User', 'Twilio', 'Speech-to-Text', 'Gemini AI', 'Decision Layer'],
    label: 'AI Workflow'
  }
];

export const roadmap = [
  {
    stage: 'Linux',
    description: 'Built command-line fluency, permissions knowledge, process handling, and service troubleshooting habits.',
    status: 'Mastered'
  },
  {
    stage: 'Git',
    description: 'Established branching, code review, and collaborative workflow discipline.',
    status: 'Mastered'
  },
  {
    stage: 'Docker',
    description: 'Containerized applications for reproducible builds and portable deployments.',
    status: 'Mastered'
  },
  {
    stage: 'AWS',
    description: 'Designed cloud-native infrastructure around compute, storage, networking, and observability.',
    status: 'Mastered'
  },
  {
    stage: 'CI/CD',
    description: 'Automated build, test, and release pipelines for reliable delivery.',
    status: 'Mastered'
  },
  {
    stage: 'Kubernetes',
    description: 'Actively learning orchestration, workload scheduling, and cluster operations.',
    status: 'Learning'
  },
  {
    stage: 'Terraform',
    description: 'Actively learning infrastructure as code for repeatable cloud provisioning.',
    status: 'Learning'
  }
];

export const achievements = [
  '2nd Runner-Up at Tark Shaashtra Hackathon',
  'AWS Cloud Practitioner certified',
  'Top 5% in NPTEL Cloud Computing'
];

export const introHighlights = [
  'Final-year Information Technology student',
  'Passionate about Cloud Infrastructure, DevOps Automation, Linux, CI/CD, and System Reliability',
  'Strong interest in scalable cloud architectures'
];


const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['JavaScript/TypeScript', 'Python', 'Ruby', 'PHP', 'SQL', 'C++', 'C'],
  },
  {
    title: 'Front-End Development',
    items: [
      'React.js',
      'Angular',
      'Vue.js',
      'Next.js',
      'Nuxt.js',
      'Svelte',
      'SvelteKit',
      'Solid.js',
      'Qwik',
      'Astro',
      'Preact',
      'HTML5',
      'CSS3',
      'Sass',
      'LESS',
      'Bootstrap',
      'Tailwind CSS',
      'Material UI',
      'Chakra UI',
      'Ant Design',
      'RxJS',
      'NgRx',
      'Zustand',
      'Recoil',
      'TanStack Query',
      'D3.js',
      'Three.js',
    ],
  },
  {
    title: 'Back-End Development',
    items: [
      'Node.js',
      'NestJS',
      'Express.js',
      'Fastify',
      'FastAPI',
      'Django',
      'Flask',
      'REST',
      'GraphQL',
      'gRPC',
      'WebSockets',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'DynamoDB',
      'Prisma ORM',
      'Kafka',
      'RabbitMQ',
      'NATS',
      'AWS Lambda',
    ],
  },
  {
    title: 'Cloud',
    items: [
      'AWS',
      'S3',
      'EC2',
      'CloudFront',
      'Lambda',
      'EKS',
      'RDS',
      'Azure',
      'Blob Storage',
      'Virtual Machines',
      'CDN',
      'Azure Functions',
      'AKS',
      'Azure Database',
      'GCP',
      'DigitalOcean',
      'Linode',
      'CloudWatch',
      'Azure Monitors',
    ],
  },
  {
    title: 'DevOps',
    items: [
      'Terraform',
      'Ansible',
      'Docker',
      'Kubernetes',
      'OpenShift',
      'Nomad',
      'Jenkins',
      'GitHub Actions',
      'GitLab CI/CD',
      'CircleCI',
      'Helm',
      'Prometheus',
      'Grafana',
      'ELK Stack',
      'Datadog',
    ],
  },
  {
    title: 'AI and Machine Learning',
    items: [
      'TensorFlow',
      'PyTorch',
      'OpenAI API',
      'AWS AI Services',
      'Recommendation Systems',
      'NLP',
      'Predictive Analytics',
    ],
  },
  {
    title: 'Testing',
    items: ['Jest', 'Cypress', 'Mocha', 'Vitest', 'Playwright'],
  },
  {
    title: 'Software Architecture',
    items: [
      'Microservices',
      'Serverless',
      'Event-Driven Architecture',
      'Cloud-Native',
      'CQRS',
      'Domain-Driven Design',
      'SOLID Principles',
      'Monorepos',
      'Distributed Systems',
      'Multi-Tenancy',
      'Fault Tolerance',
      'Observability',
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24 py-16 lg:py-20">
      <div className="max-w-5xl">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-[#64ffda]">
          Skills
        </p>
        <h2 className="mt-4 text-3xl font-bold text-slate-100 sm:text-4xl">
          Broad technical depth across product engineering, infrastructure, and delivery.
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-[#233554] bg-[#112240]/70 p-6"
            >
              <h3 className="text-lg font-semibold text-slate-100">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-teal-400/10 px-3 py-1 text-sm font-medium text-teal-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

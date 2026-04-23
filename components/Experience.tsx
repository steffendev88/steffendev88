'use client';

const Experience = () => {
  const experiences = [
    {
      company: 'Lastminute',
      position: 'Senior Full-Stack Engineer',
      period: 'Sep 2021 - Aug 2025',
      responsibilities: [
        'Led the design and maintenance of scalable full-stack applications using React, TypeScript, Next.js, and Node.js, increasing system efficiency by 40% and ensuring high-performance user experiences.',
        'Architected and optimized microservices using Node.js (Nest.js, Express.js) with RESTful APIs, GraphQL, and gRPC, reducing API response times by 35% and improving scalability.',
        'Enhanced real-time data processing by integrating Apache Kafka, RabbitMQ, and NATS, ensuring high-throughput event-driven architectures and seamless inter-service communication.',
        'Improved system resilience by deploying fault-tolerant, containerized microservices (Docker, Kubernetes) across AWS, Azure, and GCP, achieving 99.99% uptime and seamless failover handling.',
        'Optimized CI/CD workflows with GitHub Actions, GitLab CI/CD, and CircleCI, cutting deployment cycles by 30%, enabling automated, reliable, and efficient software releases.',
        'Integrated AI-powered capabilities into Node.js services using TensorFlow.js, OpenAI APIs, and AWS AI services, enhancing predictive analytics, automation, and personalization.',
        'Maximized database efficiency, reducing query execution times by 50% through PostgreSQL, MongoDB, MySQL, and Redis optimizations, leveraging TypeORM and Sequelize for structured data management.',
        'Championed Agile methodologies, driving cross-functional collaboration between front-end and back-end teams, reducing development bottlenecks and accelerating time-to-market.',
        'Elevated team efficiency by 40%, mentoring junior developers, leading code reviews, technical workshops, and best practice sessions, fostering continuous learning and high-quality engineering standards.',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Next.js',
        'Node.js',
        'NestJS',
        'Express.js',
        'GraphQL',
        'gRPC',
        'Kafka',
        'RabbitMQ',
        'NATS',
        'Docker',
        'Kubernetes',
        'AWS',
        'Azure',
        'GCP',
        'GitHub Actions',
        'GitLab CI/CD',
        'CircleCI',
        'TensorFlow.js',
        'OpenAI API',
        'PostgreSQL',
        'MongoDB',
        'MySQL',
        'Redis',
        'TypeORM',
        'Sequelize',
      ],
    },
    {
      company: 'Alten',
      position: 'Back-End Engineer',
      period: 'Sep 2019 - Aug 2021',
      responsibilities: [
        'Reduced system latency by 45% by developing scalable back-end systems using Node.js (Nest.js, Express.js), Ruby, and Python (Django/Flask) for high-traffic applications.',
        'Improved API throughput by 30% by designing and deploying optimized RESTful and GraphQL APIs, ensuring seamless front-end and service integration.',
        'Increased fault tolerance and reliability by migrating monolithic applications to microservices, improving modularity and scalability.',
        'Cut deployment cycle times by 50% through automated DevOps pipelines using Jenkins, GitLab CI/CD, and CircleCI.',
        'Reduced incident resolution time by 40% by implementing real-time logging and monitoring with Prometheus, ELK Stack, and CloudWatch.',
        'Enhanced cloud-native infrastructure by deploying high-availability solutions across AWS, Azure, and GCP, ensuring cost efficiency and scalability.',
      ],
      technologies: [
        'Node.js',
        'NestJS',
        'Express.js',
        'Ruby',
        'Python',
        'Django',
        'Flask',
        'REST',
        'GraphQL',
        'Microservices',
        'Jenkins',
        'GitLab CI/CD',
        'CircleCI',
        'Prometheus',
        'ELK Stack',
        'CloudWatch',
        'AWS',
        'Azure',
        'GCP',
      ],
    },
    {
      company: 'TeamSystem',
      position: 'Front-End Developer',
      period: 'Sep 2016 - Aug 2019',
      responsibilities: [
        'Decreased page load times by 50% by optimizing lazy loading, code splitting, and API performance.',
        'Reduced production bugs by 35% through automated testing frameworks using Jest and Mocha, improving code reliability.',
        'Collaborated with cross-functional teams, including designers and back-end developers, to deliver seamless web applications on time.',
        'Increased UI maintainability by implementing Sass and LESS, reducing frontend development overhead by 30%.',
        'Enhanced user experience by developing high-performance UIs with React.js, AngularJS, and Vue.js, ensuring cross-browser compatibility.',
        'Participated in Agile sprints and code reviews to foster a collaborative environment, driving continuous improvement within the development team.',
      ],
      technologies: [
        'React.js',
        'AngularJS',
        'Vue.js',
        'Sass',
        'LESS',
        'Jest',
        'Mocha',
        'Performance Optimization',
        'Code Splitting',
        'Cross-Browser Compatibility',
        'Agile',
      ],
    },
  ];

  return (
    <section id="experience" className="scroll-mt-24 py-16 lg:py-20">
      <div className="max-w-5xl">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-[#64ffda]">
          Experience
        </p>
        <h2 className="mt-4 text-3xl font-bold text-slate-100 sm:text-4xl">
          A track record of improving performance, resilience, and delivery across teams.
        </h2>
        <div className="mt-10 space-y-8">
          {experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="rounded-2xl border border-[#233554] bg-[#112240]/70 p-6 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-100">
                    {exp.position}
                  </h3>
                  <p className="mt-2 text-lg text-teal-300">{exp.company}</p>
                </div>
                <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#8892b0]">
                  {exp.period}
                </p>
              </div>
              <ul className="mt-6 space-y-3 text-base leading-7 text-[#a8b2d1]">
                {exp.responsibilities.map((resp) => (
                  <li key={resp} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[#64ffda]" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-teal-400/10 px-3 py-1 text-sm font-medium text-teal-300"
                  >
                    {tech}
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

export default Experience;

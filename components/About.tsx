const About = () => {
  const highlights = [
    { label: 'Experience', value: '8+ years' },
    { label: 'Uptime Achieved', value: '99.99%' },
    { label: 'Faster Queries', value: '50%' },
    { label: 'Team Efficiency', value: '40%' },
  ];

  return (
    <section
      id="summary"
      className="min-h-screen scroll-mt-24 px-0 pb-16 pt-24 lg:flex lg:items-center lg:pb-24 lg:pt-0"
    >
      <div className="max-w-4xl">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-[#64ffda]">
          Summary
        </p>
        <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-slate-100 sm:text-5xl">
          Senior full-stack engineer focused on scalable products and dependable systems.
        </h2>
        <div className="mt-8 space-y-6 text-lg leading-8 text-[#a8b2d1]">
          <p>
            Senior Full-Stack Developer with 8+ years of experience designing scalable web
            applications, high-performance APIs, and distributed systems.
          </p>
          <p>
            Expertise in microservices, real-time data processing, and secure authentication,
            with hands-on delivery across cloud infrastructure, CI/CD automation, and database
            optimization.
          </p>
          <p>
            Strong focus on performance, reliability, and maintainability in complex software
            architectures, spanning frontend platforms, backend services, DevOps pipelines, and
            AI-enhanced products.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#233554] bg-[#112240]/70 p-5"
            >
              <p className="text-3xl font-semibold text-slate-100">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#64ffda]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

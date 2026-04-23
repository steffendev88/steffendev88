const Education = () => {
  return (
    <section id="education" className="scroll-mt-24 py-16 lg:py-20">
      <div className="max-w-5xl">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-[#64ffda]">
          Education
        </p>
        <h2 className="mt-4 text-3xl font-bold text-slate-100 sm:text-4xl">
          Academic foundation in computer science.
        </h2>

        <article className="mt-10 rounded-2xl border border-[#233554] bg-[#112240]/70 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold text-slate-100">
                Norwegian University of Science and Technology
              </h3>
              <p className="mt-2 text-lg text-[#a8b2d1]">Bachelor of Computer Science</p>
            </div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-[#8892b0]">
              2012 - 2016
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Education;

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-24 py-16 pb-24 lg:py-20 lg:pb-28">
      <div className="max-w-4xl rounded-3xl border border-[#233554] bg-[#112240]/80 p-8 sm:p-10">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-[#64ffda]">
          Contact
        </p>
        <h2 className="mt-4 text-3xl font-bold text-slate-100 sm:text-4xl">
          Open to senior engineering opportunities and complex product challenges.
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#a8b2d1]">
          Based in More og Romsdal, Norway. If you want the site to include a direct LinkedIn link,
          send the exact public profile URL and it can be added immediately.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="mailto:steffenhareide.dev@gmail.com"
            className="rounded-md border border-[#64ffda] px-5 py-3 font-medium text-[#64ffda] transition-colors hover:bg-[#64ffda]/10"
          >
            steffenhareide.dev@gmail.com
          </a>
          <span className="rounded-md border border-[#233554] px-5 py-3 text-slate-300">
            More og Romsdal, Norway
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;

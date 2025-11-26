import { ButtonPrimary, ButtonOutline } from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="pb-10 relative min-h-screen flex items-center pt-20 lg:pt-28 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl animate-pulse delay-500"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 items-center gap-16 lg:gap-20">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            {/* Avatar & Status */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-400 to-purple-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <figure className="img-box w-12 h-12 rounded-full relative">
                  <img
                    src="/images/avatar-1.jpg"
                    alt="Mohamed Salah"
                    className="w-full h-full rounded-full object-cover border-2 border-zinc-800"
                  />
                </figure>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 bg-zinc-800/50 rounded-full border border-zinc-700/50 backdrop-blur-sm">
                <span className="relative w-2 h-2 rounded-full bg-emerald-400">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping"></span>
                </span>
                <span className="text-sm font-medium text-zinc-300">
                  Available for work
                </span>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-8 lg:mb-12">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Building{" "}
                <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Scalable
                </span>{" "}
                Modern Websites
              </h1>
              <p className="text-xl text-zinc-400 leading-relaxed max-w-2xl">
                Crafting digital experiences that combine innovative design with
                cutting-edge technology for the future web.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 lg:justify-start justify-center">
              <ButtonPrimary
                label="Download CV"
                icon={
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                }
                classes="transform hover:scale-105 transition-transform duration-300"
              />
              <ButtonOutline
                href="#work"
                label="Explore My Work"
                icon="arrow_downward"
                classes="group hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-16 pt-8 border-t border-zinc-800/50">
              {[
                {
                  number: "1+",
                  label: "Years Experience",
                  color: "from-sky-400 to-blue-500",
                },
                {
                  number: "8+",
                  label: "Projects Done",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  number: "4+",
                  label: "Happy Clients",
                  color: "from-amber-400 to-orange-500",
                },
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div
                    className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
                  >
                    {stat.number}
                  </div>
                  <div className="text-sm text-zinc-400 group-hover:text-white transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="hidden lg:block">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-sky-400/30 via-blue-500/20 to-purple-600/30 rounded-[60px] blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

              <div className="relative bg-gradient-to-br from-zinc-800/50 to-zinc-900/30 rounded-[50px] p-2 backdrop-blur-sm border border-zinc-700/50 shadow-2xl">
                <div className="relative rounded-[45px] overflow-hidden">
                  <img
                    src="/images/hero-banner.png"
                    alt="Mohamed Salah"
                    className="w-full h-auto transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-zinc-900/10 rounded-[45px] group-hover:from-black/10 group-hover:to-zinc-900/20 transition-all duration-500"></div>

                  {/* Shine effect */}
                  <div className="absolute inset-0 rounded-[45px] bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-zinc-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-zinc-400 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

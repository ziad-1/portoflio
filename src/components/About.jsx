import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const aboutItems = [
  {
    label: "Project done",
    number: 8,
    suffix: "+",
    icon: "💻",
    color: "from-purple-500 to-pink-500",
  },
  {
    label: "Years of experience",
    number: 1,
    suffix: "+",
    icon: "🚀",
    color: "from-sky-400 to-blue-500",
  },
  {
    label: "Happy clients",
    number: 4,
    suffix: "+",
    icon: "⭐",
    color: "from-amber-400 to-orange-500",
  },
];

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 500,
      offset: 100,
    });
  }, []);

  return (
    <section
      id="about"
      className="relative py-28 lg:py-36 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-zinc-800/50 rounded-full border border-zinc-700/50 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-ping"></span>
            <span className="text-sm font-medium text-zinc-300">About Me</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About
            <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            I am a passionate web developer with a focus on creating dynamic and
            responsive web applications...
          </p>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-1 gap-8 md:grid-cols-3 max-w-5xl mx-auto mb-20"
        >
          {aboutItems.map((item, index) => (
            <div
              key={index}
              className="group relative"
              data-aos="zoom-in"
              data-aos-delay={index * 200}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
              <div className="relative flex flex-col items-center text-center p-8 bg-zinc-900/80 backdrop-blur-sm rounded-xl border border-zinc-800/50 group-hover:border-zinc-700/50 transition-all duration-500 group-hover:scale-105">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-2xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                >
                  {item.icon}
                </div>

                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-5xl font-bold bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">
                    {item.number}
                  </span>
                  <span className="text-3xl font-semibold text-sky-400">
                    {item.suffix}
                  </span>
                </div>

                <span className="text-lg font-medium text-zinc-300 group-hover:text-white transition-colors">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Technologies */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <h3 className="text-3xl font-bold text-white mb-4">
              Technologies I Work With
            </h3>
            <p className="text-zinc-400 text-lg">
              Tools and technologies I use to bring ideas to life
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { name: "React", icon: "⚛️", level: 90 },
              { name: "JavaScript", icon: "🟨", level: 85 },
              { name: "Tailwind", icon: "🎨", level: 95 },
              { name: "Git", icon: "📦", level: 88 },
              { name: "HTML5", icon: "📄", level: 98 },
              { name: "CSS3", icon: "🖌️", level: 92 },
              { name: "npm", icon: "📦", level: 85 },
              { name: "Vite", icon: "⚡", level: 90 },
              { name: "Figma", icon: "🎯", level: 78 },
              { name: "Bootstrap", icon: "🎨", level: 95 },
            ].map((tech, i) => (
              <div
                key={tech.name}
                className="group relative p-6 bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-800/50 hover:border-sky-400/30 transition-all duration-500 hover:scale-105"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="text-center">
                  <div className="text-3xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                  <h4 className="font-semibold text-white mb-2">{tech.name}</h4>
                  <div className="w-full bg-zinc-800 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-sky-400 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${tech.level}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-zinc-400 mt-2 block">
                    {tech.level}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16" data-aos="zoom-in">
          <p className="text-zinc-400 text-lg mb-8">
            Interested in working together?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-semibold rounded-xl hover:scale-105 transform transition-all duration-300 shadow-lg shadow-sky-400/25 hover:shadow-xl hover:shadow-sky-400/35">
            Let's Work Together
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;

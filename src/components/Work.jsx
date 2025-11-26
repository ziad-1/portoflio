import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const works = [
  {
    imgSrc: "/images/project-1.jpg",
    title: "Shoes eCommerce website",
    tags: ["Dynamic Data", "Responsive"],
    projectLink: "https://multineststore-x3v1.vercel.app/",
    githubLink: "https://github.com/ziad-1/multineststore",
    icon: "🛒",
  },
  {
    imgSrc: "/images/project-2.jpg",
    title: "Free stock photo app",
    tags: ["API", "SPA"],
    projectLink: "https://pixstock-official.vercel.app/",
    githubLink: "#",
    icon: "📸",
  },
  {
    imgSrc: "/images/project-3.jpg",
    title: "Hotel Booking App",
    tags: ["Development", "Dynamic Data"],
    projectLink: "https://hotellux-ivory.vercel.app/",
    githubLink: "https://github.com/ziad-1/hotellux",
    icon: "🏠",
  },
  {
    imgSrc: "/images/project-4.jpg",
    title: "Weather App",
    tags: ["Live Data", "API"],
    projectLink: "https://weatherpro-one.vercel.app/",
    githubLink: "https://github.com/ziad-1/weatherpro",
    icon: "☔",
  },
  {
    imgSrc: "/images/project-5.jpg",
    title: "eCommerce website",
    tags: ["eCommerce", "API"],
    projectLink: "https://ecommerce1-dun.vercel.app/",
    githubLink: "https://github.com/ziad-1/ecommerce1",
    icon: "🛒",
  },
  {
    imgSrc: "/images/project-6.jpg",
    title: "Expenses Tracker",
    tags: ["Web-design", "Development"],
    projectLink: "https://expensetracker-eight-alpha.vercel.app/",
    githubLink: "https://github.com/ziad-1/expensetracker",
    icon: "💰",
  },
];

const Work = () => {
  useEffect(() => {
    AOS.init({
      duration: 500,
      easing: "ease-in-out",
      offset: 100,
    });
  }, []);

  return (
    <section
      id="work"
      className="py-28 lg:py-36 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-zinc-800/50 rounded-full border border-zinc-700/50 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-ping"></span>
            <span className="text-sm font-medium text-zinc-300">My Work</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Portfolio{" "}
            <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>

          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            A collection of projects that showcase my skills in web development,
            design, and problem-solving. Each project represents a unique
            challenge and learning experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
              className="group relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-800/50 hover:border-sky-400/30 transition-all duration-500 hover:scale-105 overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={work.imgSrc}
                  alt={work.title}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Project Icon */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-zinc-900/80 backdrop-blur-sm rounded-xl flex items-center justify-center text-xl transform group-hover:scale-110 transition-transform duration-300">
                  {work.icon}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                  {work.title}
                </h3>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {work.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      data-aos="fade-up"
                      data-aos-delay={tagIndex * 120}
                      className="px-3 py-1 bg-zinc-800 text-zinc-300 text-sm rounded-full border border-zinc-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {work.projectLink && (
                    <a
                      href={work.projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-sky-400 text-zinc-900 text-center py-2 px-4 rounded-lg font-semibold hover:bg-sky-300 transition-colors duration-300 text-sm"
                    >
                      Live Demo
                    </a>
                  )}
                  {work.githubLink && (
                    <a
                      href={work.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-zinc-800 text-zinc-300 text-center py-2 px-4 rounded-lg font-semibold hover:bg-zinc-700 transition-colors duration-300 text-sm border border-zinc-700/50"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16" data-aos="fade-up">
          <p className="text-zinc-400 text-lg mb-8">
            Interested in working together?
          </p>
          <a
            href="https://github.com/ziad-1?tab=repositories"
            target="_blank"
            className="px-8 py-4 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-semibold rounded-xl hover:scale-105 transform transition-all duration-300 shadow-lg shadow-sky-400/25 hover:shadow-xl hover:shadow-sky-400/35"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Work;

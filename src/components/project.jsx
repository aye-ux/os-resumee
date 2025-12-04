export default function Project({ onBackClick }) {
  const PALETTE = {
    bgLight: 'bg-[#F5DCE0]',
    accent: 'bg-[#E18AAA]',
    textPrimary: 'text-pink-900',
    textAccent: 'text-white',
    border: 'border-[#E4A0B7]',
  };

  const projects = [
    {
      title: "Midterm App Devs",
      description: "A full-stack web application showcasing app development projects.",
      imageUrl: "images/p1.png",
      liveUrl: "https://midtermappdevs.vercel.app/",
      repoUrl: "https://github.com/ryleive039/midtermappdevs"
    },
    {
      title: "3A Product Card",
      description: "A product card UI with modern styling and responsive design.",
      imageUrl: "images/k2.jpg",
      liveUrl: "https://github.com/aye-ux/Project-no.1",
      repoUrl: "https://github.com/aye-ux/Project-no.1"
    },
    {
      title: "Holy Verse API",
      description: "A personal website api activity",
      imageUrl: "images/k4.png",
      liveUrl: "https://kayerucas-bsit-2a.netlify.app/",
      repoUrl: "https://github.com/aye-ux/kayerucas/blob/main/index.html"
    },
    {
      title: "Kaye UI (Figma Design)",
      description: "A clean and elegant UI/UX design created inside Figma.",
      imageUrl: "images/k3.png",
      liveUrl: "https://www.figma.com/design/ufWbl1yumXd0kZQIg53Kjs/Kaye-Gwapa?node-id=0-1&p=f&t=jlzvXdgFxeeWoid6-0",
      repoUrl: null,
    }
  ];

  return (
    <div
      className={`${PALETTE.bgLight} min-h-screen pt-[64px] md:pl-65 p-6 sm:p-10`}
      style={{ transition: 'padding 0.3s ease' }}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-6">
        <h2 className={`text-4xl font-serif ${PALETTE.textPrimary} tracking-wide`}>PROJECTS</h2>
        <button
          onClick={onBackClick}
          className={`px-4 py-2 rounded-full ${PALETTE.accent} ${PALETTE.textAccent} hover:bg-[#d87f94] transition`}
        >
          ← Back
        </button>
      </div>

      <div
        className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
        style={{ maxWidth: '100%', margin: '0 auto' }}
      >
        {projects.map(({ title, description, imageUrl, liveUrl, repoUrl }, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg shadow-lg border ${PALETTE.border} flex flex-col overflow-hidden max-w-xs mx-auto`}
            style={{ minHeight: '420px' }}
          >
            <a
              href={liveUrl || repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block flex-shrink-0"
            >
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
            </a>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className={`text-xl font-semibold mb-3 ${PALETTE.textPrimary}`}>{title}</h3>
              <p className="text-pink-900 flex-grow">{description}</p>
              <div className="mt-6 flex gap-4 flex-wrap">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 ${PALETTE.accent} ${PALETTE.textAccent} rounded-md hover:bg-[#d87f94] transition`}
                  >
                    View Project
                  </a>
                )}
                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 border border-pink-500 text-pink-900 rounded-md hover:bg-pink-500 hover:text-white transition`}
                  >
                    GitHub Repo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

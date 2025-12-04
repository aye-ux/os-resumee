export default function Profile({ onAboutClick }) {
  return (
    <section
      id="home"
      className="
        relative 
        flex flex-col lg:flex-row items-center lg:items-start 
        justify-start gap-12 
        pt-20  /* space for mobile top navbar (64px + some margin) */
        px-4 sm:px-10 lg:px-24 
        min-h-screen 
        md:ml-48  /* left margin for desktop sidebar */
      "
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/e2/2f/04/e22f048ecf8c089f997727389637a32e.jpg')",
        }}
      ></div>

      {/* Overlay Box */}
      <div
        className="relative w-full max-w-5xl 
        bg-white/40 backdrop-blur-md 
        rounded-3xl p-6 sm:p-10 
        shadow-xl flex flex-col lg:flex-row gap-10"
      >
        {/* Profile Image */}
        <div
          className="z-10 w-40 h-40 
          sm:w-52 sm:h-52 
          lg:w-64 lg:h-64 
          overflow-hidden rounded-full shadow-md flex-shrink-0 mx-auto lg:mx-0"
        >
          <img
            src="/k.jpg"
            alt="Profile"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        {/* Profile Info */}
        <div
          className="z-10 flex-1 text-center lg:text-left 
          flex flex-col items-center lg:items-start"
        >
          {/* View Resume button */}
          <button
            onClick={onAboutClick}
            className="bg-pink-200/70 backdrop-blur-sm 
            text-pink-900 px-6 py-3 rounded-full 
            text-sm sm:text-base 
            mb-6 font-semibold shadow 
            hover:bg-pink-300 transition"
          >
            View Resume
          </button>

          {/* Name */}
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-serif 
            tracking-wide mb-2"
          >
            KAYE <span className="ml-2">RUCAS</span>
          </h1>

          {/* Role */}
          <h2
            className="text-lg sm:text-xl lg:text-2xl 
            text-pink-900 uppercase font-light mb-6 tracking-wide"
          >
            Web Designer
          </h2>

          {/* Description */}
          <p
            className="text-gray-700 leading-relaxed mb-8 
            text-base sm:text-lg lg:text-xl max-w-xl"
          >
            A dedicated BSIT student with a strong interest in technology, software,
            and system development. I enjoy learning new tools, solving technical
            problems, and building projects that improve efficiency and user
            experience. I’m committed to growing my skills and becoming a competent
            IT professional.
          </p>

          {/* Social Icons */}
          <div className="flex gap-6 justify-center lg:justify-start">
            {/* Facebook */}
            <a
              href="https://web.facebook.com/kaye.rucas/"
              className="w-12 h-12 flex items-center justify-center rounded-full 
              bg-white shadow hover:bg-pink-900 hover:text-white transition 
              transform hover:scale-110"
              aria-label="Facebook"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-6 h-6"
              >
                <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1 .9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/k_gonzales21/"
              className="w-12 h-12 flex items-center justify-center rounded-full 
              bg-white shadow hover:bg-pink-900 hover:text-white transition 
              transform hover:scale-110"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-6 h-6"
              >
                <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 4c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2c1.7 0 3 1.3 3 3s-1.3 3-3 3a3 3 0 1 1 0-6zm4.5-3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/aye-ux"
              className="w-12 h-12 flex items-center justify-center rounded-full 
              bg-white shadow hover:bg-pink-900 hover:text-white transition 
              transform hover:scale-110"
              aria-label="GitHub"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-6 h-6"
              >
                <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.6-1.4-5.6-6.2 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2.8.9 1.2 2 1.2 3.3 0 4.8-2.9 5.9-5.6 6.2.4.3.8 1 .8 2v3c0 .3.2.6.8.5A12 12 0 0 0 12 .5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

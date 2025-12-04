export default function About({ onBackClick }) {
  return (
    <section
      className="
        md:ml-48  /* left margin for sidebar on desktop */
        w-full max-w-6xl mx-auto
        px-4 sm:px-8 lg:px-12
        pt-20 sm:pt-24  /* padding top to clear mobile top navbar */
        py-12 sm:py-16
        flex flex-col md:flex-row
        font-serif relative bg-cover bg-center
      "
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/e2/2f/04/e22f048ecf8c089f997727389637a32e.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm rounded-xl"></div>

      <div className="relative z-10 flex flex-col md:flex-row gap-12 w-full">
        {/* LEFT SIDE */}
        <div
          className="
            flex flex-col items-center md:items-start
            gap-6 md:gap-8 w-full md:w-1/3
          "
        >
          {/* Image */}
          <div
            className="
              w-40 h-40 sm:w-52 sm:h-52 lg:w-64 lg:h-64
              overflow-hidden rounded-full shadow-md
            "
          >
            <img src="/ky.jpg" className="w-full h-full object-cover" />
          </div>

          {/* Name */}
          <h1
            className="
              text-3xl sm:text-4xl lg:text-5xl
              font-bold text-gray-800 tracking-wider
              text-center md:text-left
            "
          >
            KAYE RUCAS
          </h1>

          {/* Skills Card */}
          <div
            className="
              border border-pink-300 bg-pink-200/80
              rounded-lg p-5 sm:p-6 w-full shadow-md
            "
          >
            <h3 className="text-gray-800 font-semibold mb-3 sm:mb-4 text-base sm:text-lg">
              SKILLS
            </h3>

            <div className="flex flex-wrap gap-2">
              {["JavaScript", "React/Next.js", "TailwindCSS", "C#", "Figma"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm bg-pink-600 text-white rounded-full shadow"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="md:w-2/3 flex flex-col gap-8 relative">
          {/* Back button — repositioned for cleaner structure */}
          <div className="flex justify-end mb-2 md:mb-0">
            <button
              onClick={onBackClick}
              className="
                bg-pink-600 text-white px-5 sm:px-6 py-1.5
                rounded-full shadow-md hover:bg-pink-700
                text-xs sm:text-sm
              "
            >
              ← Back
            </button>
          </div>

          {/* Profile Summary */}
          <section className="bg-white/60 p-6 lg:p-8 rounded-lg shadow">
            <h2 className="text-gray-800 font-semibold mb-3 sm:mb-4 text-lg">
              PROFILE SUMMARY
            </h2>
            <p className="text-base sm:text-lg text-gray-800 leading-relaxed">
              I am an Information Technology student at Cordova Public College with
              a strong passion for Web Design.
            </p>
            <p className="text-base sm:text-lg text-gray-800 mt-3 leading-relaxed">
              I am an enthusiastic learner committed to improving my design and development skills.
            </p>
          </section>

          {/* Personal Info */}
          <section className="bg-white/60 p-6 lg:p-8 rounded-lg shadow">
            <h2 className="text-gray-800 font-semibold mb-3 sm:mb-4 text-lg">
              PERSONAL INFORMATION
            </h2>
            <ul className="space-y-2 text-gray-800 text-base sm:text-lg">
              <li><strong>Birth Date:</strong> September 19, 2005</li>
              <li><strong>Birth Place:</strong> Cebu City, Philippines</li>
              <li><strong>Age:</strong> 19</li>
              <li><strong>Sex:</strong> Female</li>
              <li><strong>Civil Status:</strong> Single</li>
              <li><strong>Religion:</strong> Roman Catholic</li>
              <li><strong>Nationality:</strong> Filipino</li>
            </ul>
          </section>

          {/* Education */}
          <section className="bg-white/60 p-6 lg:p-8 rounded-lg shadow">
            <h2 className="text-gray-800 font-semibold mb-3 sm:mb-4 text-lg">
              EDUCATION ATTAINMENT
            </h2>
            <div className="space-y-2 text-gray-800 text-base sm:text-lg">
              <p><strong>Elementary:</strong> Maribago Elementary School</p>
              <p><strong>Junior High School:</strong> Maribago High School</p>
              <p><strong>Senior High School:</strong> Rizwoods Colleges Montessori School</p>
              <p><strong>College:</strong> Cordova Public College</p>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

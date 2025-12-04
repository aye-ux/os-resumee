export default function Contacts({ onClose }) {
  return (
    <section
      id="contacts"
      className="relative flex flex-col items-center justify-center min-h-screen 
                 px-6 sm:px-12 md:px-16 lg:px-32 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/e2/2f/04/e22f048ecf8c089f997727389637a32e.jpg')",
      }}
    >
      {/* MAIN WRAPPER */}
      <div
        className="w-full max-w-lg sm:max-w-xl md:max-w-2xl rounded-3xl shadow-2xl
                   p-6 sm:p-8 md:p-10 
                   backdrop-blur-lg flex flex-col gap-6 sm:gap-8 border"
        style={{
          backgroundColor: "rgba(245, 220, 224, 0.75)", 
          borderColor: "#E4A0B7", 
        }}
      >
        {/* CONTACT HEADER */}
        <div
          className="text-center py-4 sm:py-5 rounded-2xl shadow font-serif font-bold
                     text-3xl sm:text-4xl md:text-5xl"
          style={{
            backgroundColor: "#EFCFD4", 
            color: "#333",
            border: "1px solid #E4A0B7",
          }}
        >
          Contact Me
        </div>

        {/* CONTACT INFO */}
        <div className="flex flex-col gap-3 sm:gap-4 text-base sm:text-lg font-serif text-[#333]">
          <p>
            <span className="font-bold text-black">Email:</span> rucaskaye@gmail.com
          </p>
          <p>
            <span className="font-bold text-black">Phone:</span> +63 9067669128
          </p>
          <p>
            <span className="font-bold text-black">Address:</span> Maribago, Lapu-Lapu
            City, Cebu, Philippines
          </p>
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex gap-4 sm:gap-6 justify-center mt-3 sm:mt-4">
          <a
            href="https://web.facebook.com/kaye.rucas/"
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center 
                       rounded-full bg-white shadow 
                       hover:bg-[#E18AAA] hover:text-white transition 
                       transform hover:scale-110"
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6"
            >
              <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1 .9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/k_gonzales21/"
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center 
                       rounded-full bg-white shadow 
                       hover:bg-[#E18AAA] hover:text-white transition 
                       transform hover:scale-110"
            aria-label="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6"
            >
              <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 4c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2c1.7 0 3 1.3 3 3s-1.3 3-3 3a3 3 0 1 1 0-6zm4.5-3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
            </svg>
          </a>

          <a
            href="https://github.com/aye-ux"
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center
                       rounded-full bg-white shadow 
                       hover:bg-[#E18AAA] hover:text-white transition 
                       transform hover:scale-110"
            aria-label="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5 sm:w-6 sm:h-6"
            >
              <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.6-4-1.6-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.6-1.4-5.6-6.2 0-1.3.5-2.4 1.2-3.3-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2 .6 1.6.2 2.9.1 3.2.8.9 1.2 2 1.2 3.3 0 4.8-2.9 5.9-5.6 6.2.4.3.8 1 .8 2v3c0 .3.2.6.8.5A12 12 0 0 0 12 .5z" />
            </svg>
          </a>
        </div>

        </div>
    </section>
  );
}

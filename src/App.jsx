import React, { useState } from "react";
import Navbar from "./components/navbar";
import Profile from "./components/profile";
import About from "./components/about";
import Project from "./components/project";
import PinkScheduling from "./components/PinkScheduling";
import Contacts from "./components/contact";
function App() {
  const [currentView, setCurrentView] = useState("home");

  const showHome = () => setCurrentView("home");
  const showAbout = () => setCurrentView("about");
  const showProjects = () => setCurrentView("projects");
  const showCpuScheduling = () => setCurrentView("cpuScheduling");
  const showContacts = () => setCurrentView("contact");

  return (
    <div>
      <Navbar
        onHomeClick={showHome}
        onProjectsClick={showProjects}
        onCpuClick={showCpuScheduling}
        onContactsClick={showContacts}

      />

      {currentView === "home" && <Profile onAboutClick={showAbout} />}
      {currentView === "about" && <About onBackClick={showHome} />}
      {currentView === "projects" && <Project onBackClick={showHome} />}
      {currentView === "cpuScheduling" && <PinkScheduling />}
        {currentView === "contact" && <Contacts />}
    </div>
  );
}

export default App;
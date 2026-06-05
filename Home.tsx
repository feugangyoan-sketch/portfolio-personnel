import { useState, useRef } from "react";
import { Menu, X, ExternalLink, Github, Linkedin, Mail, Download, Code, Shield, Cloud, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toast } from "sonner";

/**
 * DESIGN PHILOSOPHY: Moderne & Énergique
 * - Palette : Bleu (#0066FF) + Orange (#FF9500) + Noir (#1A1A1A)
 * - Contraste élevé et animations fluides
 * - Design vibrant et professionnel
 */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const { ref: aboutRef, isVisible: aboutVisible } = useScrollAnimation();
  const { ref: projectsRef, isVisible: projectsVisible } = useScrollAnimation();
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollAnimation();
  const { ref: educationRef, isVisible: educationVisible } = useScrollAnimation();
  const { ref: contactRef, isVisible: contactVisible } = useScrollAnimation();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    if (!name || !email || !message) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    if (!email.toString().includes("@")) {
      toast.error("Veuillez entrer une adresse email valide");
      return;
    }

    toast.success("Message envoyé avec succès !");
    formRef.current?.reset();
  };

  const projects = [
    {
      title: "Calculatrice",
      description: "Permet de faire des calculs mathématiques avancés avec une interface intuitive",
      technologies: ["Python"],
      link: "#",
    },
    {
      title: "Site E-commerce",
      description: "Plateforme de vente de vêtements en ligne avec panier et paiement",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "#",
    },
    {
      title: "Music Player",
      description: "Lecteur de musique avec contrôles avancés et gestion de playlist",
      technologies: ["Python"],
      link: "#",
    },
  ];

  const skills = [
    { name: "Cyber Sécurité", icon: Shield },
    { name: "DevOps/Cloud", icon: Cloud },
    { name: "Réseaux/Système", icon: Code },
    { name: "Bases de Données", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-sm z-50 border-b border-orange-500/30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            YOAN
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {["À propos", "Projets", "Compétences", "Formation", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium hover:text-orange-500 transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-orange-500 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-orange-500/10 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-b border-orange-500/30 px-6 py-4 space-y-3">
            {["À propos", "Projets", "Compétences", "Formation", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left text-sm font-medium hover:text-orange-500 transition-colors py-2"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-orange-600/20 blur-3xl -z-10"></div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              <span className="text-white">Bienvenue, je suis</span>
              <br />
              <span className="bg-gradient-to-r from-blue-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                FEUGANG FEUSSI YOAN ALANE
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              Développeur & UI/UX Designer passionné par le DevOps, la cyber sécurité et le développement cloud.
              Jeune étudiant ambitieux basé à Douala, Cameroun.
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              onClick={() => scrollToSection("projets")}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
            >
              Voir mes projets
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="border-2 border-orange-500 hover:bg-orange-500/10 text-orange-500 px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Me contacter
            </Button>
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent max-w-6xl mx-auto"></div>

      {/* About Section */}
      <section
        id="à propos"
        ref={aboutRef}
        className={`py-20 px-6 max-w-6xl mx-auto transition-all duration-700 ${
          aboutVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          <span className="text-white">À </span>
          <span className="bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            propos
          </span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p>
              Je suis un développeur et designer passionné par la création de solutions technologiques innovantes.
              Avec une expertise en DevOps, cyber sécurité et développement cloud, j'aime repousser les limites
              de ce qui est possible.
            </p>
            <p>
              Ma passion réside dans la combinaison du design élégant et de la fonctionnalité robuste. Je crois
              que la technologie doit être à la fois puissante et accessible.
            </p>
            <p>
              Basé à Douala, Cameroun, je suis toujours à la recherche de nouveaux défis et d'opportunités
              pour collaborer avec d'autres passionnés de technologie.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-600/20 to-orange-600/20 rounded-lg p-8 border border-blue-500/30">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span className="text-gray-300">Douala, Cameroun</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-300">Étudiant & Développeur</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-300">Passionné par l'innovation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent max-w-6xl mx-auto"></div>

      {/* Projects Section */}
      <section
        id="projets"
        ref={projectsRef}
        className={`py-20 px-6 max-w-6xl mx-auto transition-all duration-700 ${
          projectsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          <span className="text-white">Mes </span>
          <span className="bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            Projets
          </span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-900 to-black border border-blue-500/30 rounded-lg p-6 hover:border-orange-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-2"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                <ExternalLink size={20} className="text-blue-500 group-hover:text-orange-500 transition-colors" />
              </div>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold bg-gradient-to-r from-blue-600/30 to-orange-600/30 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30 group-hover:border-orange-500/60 transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent max-w-6xl mx-auto"></div>

      {/* Skills Section */}
      <section
        id="compétences"
        ref={skillsRef}
        className={`py-20 px-6 max-w-6xl mx-auto transition-all duration-700 ${
          skillsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          <span className="text-white">Mes </span>
          <span className="bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            Compétences
          </span>
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group flex items-center gap-6 p-6 bg-gradient-to-r from-blue-600/10 to-orange-600/10 border border-blue-500/30 rounded-lg hover:border-orange-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
              >
                <div className="p-4 bg-gradient-to-br from-blue-600 to-orange-600 rounded-lg group-hover:shadow-lg group-hover:shadow-orange-500/50 transition-all">
                  <Icon size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                  <p className="text-gray-400 text-sm">Expertise avancée</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent max-w-6xl mx-auto"></div>

      {/* Education Section */}
      <section
        id="formation"
        ref={educationRef}
        className={`py-20 px-6 max-w-6xl mx-auto transition-all duration-700 ${
          educationVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          <span className="text-white">Formation & </span>
          <span className="bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            CV
          </span>
        </h2>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Parcours Académique</h3>
            <div className="space-y-6">
              <div className="border-l-4 border-orange-500 pl-6 py-4 bg-gradient-to-r from-blue-600/10 to-transparent rounded-r-lg">
                <h4 className="text-xl font-bold text-white">Étudiant en Informatique</h4>
                <p className="text-orange-500 font-semibold">Université / Institut Technique</p>
                <p className="text-gray-400 text-sm">En cours</p>
                <p className="text-gray-300 mt-2">Spécialisation en DevOps, Cyber Sécurité et Cloud Computing</p>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <Button className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white gap-2 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50">
              <Download size={18} />
              Télécharger mon CV
            </Button>
          </div>
        </div>
      </section>

      {/* Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent max-w-6xl mx-auto"></div>

      {/* Contact Section */}
      <section
        id="contact"
        ref={contactRef}
        className={`py-20 px-6 max-w-6xl mx-auto transition-all duration-700 ${
          contactVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          <span className="text-white">Me </span>
          <span className="bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            Contacter
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Coordonnées</h3>
              <div className="space-y-4">
                <a
                  href="mailto:feugangyoan@gmail.com"
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-600/10 to-orange-600/10 border border-blue-500/30 rounded-lg hover:border-orange-500/60 transition-all duration-300 group"
                >
                  <Mail size={24} className="text-orange-500 group-hover:text-orange-400" />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-semibold">feugangyoan@gmail.com</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-600/10 to-orange-600/10 border border-blue-500/30 rounded-lg">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-gray-400 text-sm">Localisation</p>
                    <p className="text-white font-semibold">Douala, Cameroon</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-6">Réseaux Sociaux</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/feugangyoan-sketch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-gradient-to-br from-blue-600 to-orange-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-110"
                >
                  <Github size={24} className="text-white" />
                </a>
                <a
                  href="https://linkedin.com/in/feugangyouan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-gradient-to-br from-blue-600 to-orange-600 rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin size={24} className="text-white" />
                </a>
                <a
                  href="mailto:feugangyoan@gmail.com"
                  className="p-4 bg-gradient-to-br from-blue-600 to-orange-600 rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 hover:scale-110"
                >
                  <Mail size={24} className="text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-900 to-black border border-blue-500/30 rounded-lg p-8">
            <h3 className="text-xl font-bold text-white mb-6">Envoyez-moi un message</h3>
            <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Nom</label>
                <input
                  type="text"
                  name="name"
                  className="w-full px-4 py-3 bg-gray-800 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition-all"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  className="w-full px-4 py-3 bg-gray-800 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition-all"
                  placeholder="votre.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Message</label>
                <textarea
                  rows={4}
                  name="message"
                  className="w-full px-4 py-3 bg-gray-800 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition-all resize-none"
                  placeholder="Votre message..."
                ></textarea>
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50"
              >
                Envoyer
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-orange-500/30 py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 FEUGANG FEUSSI YOAN ALANE. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Développeur & Designer | DevOps | Cyber Sécurité | Cloud
          </p>
        </div>
      </footer>
    </div>
  );
}

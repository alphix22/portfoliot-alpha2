import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Github, Cpu, Database, BarChart3, Brain } from "lucide-react";
import softSkills from "./data/softSkills";

const HERO_SRC = "/images/alpha-photo.png";


export default function App() {
  const bio = {
    name: "BAH Alpha",
    nickname: "Alphix",
    nationality: "Français",
    birth: "22 septembre 2003 — Cergy",
        height: "1,80 m",
    weightClass: "Data",
    roles: ["Informatiques", "Basketteur", "Sapeur-pompier volontaire"],
  };

  const formations = [
    "2024 — Bachelor Informatique, ECE Paris 15",
    "2022 — Baccalauréat Systèmes Numériques, Lycée Claude Chappe (Nanterre)",
    "2019 — Diplôme National du Brevet, Collège Les Toupets (Vauréal)",
  ];

  const projetsAcademiques = [
    {
      title: "Analyse de données – Prédiction de l’obtention du Baccalauréat",
      description: [
        "Analyse statistique de la réussite au baccalauréat (général, technologique, professionnel) selon le genre et le milieu social.",
        "Exploitation de données ouvertes du Ministère de l’Éducation nationale (DataGouv).",
        "Étude des indicateurs : inscrits, établissements, taux de réussite, répartition par sexe et milieu social.",
        "Comparaison des taux d’obtention et de non-obtention par filière."
      ],
      tools: "Python · Pandas · NumPy · Matplotlib",
    },
    {
      title: "Machine Learning – Classification d’images multi-classes (SVM)",
      description: [
        "Pipeline complet de classification d’images sur un dataset réel (Pokémon – 8 000 images, 150 classes).",
        "Prétraitement : redimensionnement, normalisation, conversion en tenseurs.",
        "Réduction de dimension via PCA après extraction de features.",
        "Entraînement et comparaison de SVM (linéaire, polynomial, RBF).",
        "Évaluation : accuracy, classification report multi-classes, matrice de confusion."
      ],
      tools: "Python · PyTorch · scikit-learn",
    },
    {
      title: "Data Mining – Prédiction de la maladie cardiaque (K-NN)",
      description: [
        "Implémentation d’un modèle K-NN sur le dataset Heart Disease Cleveland (UC).",
        "Normalisation des variables avec StandardScaler.",
        "Validation croisée 5-fold et sélection du nombre optimal de voisins.",
        "Analyse des facteurs de risque cardiovasculaires les plus influents."
      ],
      tools: "Python · scikit-learn · Pandas",
    },
    {
      title: "Data Visualisation – Impact des paris sportifs",
      description: [
        "Création de tableaux de bord analytiques sur l’impact économique des paris sportifs.",
        "Analyses : montants pariés par région et par sport, profits/pertes, nombre de parieurs, audience.",
        "Sources de données : Statista."
      ],
      tools: "Power BI · Python · Matplotlib",
    },
  ];

  function formatName(filename) {
    return filename
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // Variants pour l'apparition progressive des badges Soft Skills
  const softContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  };

  const softItem = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  };

  const experiences = [
    {
      year: " 2026",
      title: "Data Analyst — Astemo France",
      details: [
        "Conception de tableaux de bord interactifs et d’indicateurs de performance (KPI) sous Power BI",
        "Collecte, nettoyage, transformation et modélisation des données (ETL) avec Power Query et DAX",
        "Analyse des données pour identifier tendances, anomalies et axes d’amélioration",
        "Automatisation du traitement et de la consolidation des données avec Python et PowerShell",
        "Participation à des projets de supervision industrielle et de suivi de la performance opérationnelle",
        "Collaboration avec les équipes métiers pour concevoir des solutions d’aide à la décision",
      ],
    },
    {
      year: "2022–2024",
      title: "Alternance — SDIS 78",
      details: [
        "Assistance utilisateur : tickets GLPI, support présentiel et à distance",
        "Gestion des accès, mots de passe et droits utilisateurs",
        "Administration systèmes et réseaux (Active Directory, VMware)",
        "Installation et maintenance logicielle et matérielle",
        "Supervision des clés token et gestion des accès",
      ],
    },
    {
      year: "2022",
      title: "Stage — MSM Service",
      details: [
        "Installation Windows et macOS",
        "Déploiement d’outils bureautiques (Office)",
        "Mise en place de solutions antivirus",
      ],
    },
    {
      year: "2022",
      title: "Job d’été — Fidelidade",
      details: [
        "Gestion et indexation de courriers (GED)",
        "Archivage et traitement documentaire",
        "Organisation administrative et données confidentielles",
      ],
    },
    {
      year: "2021",
      title: "Stage — Guillaume Architecte",
      details: [
        "Production de plans et rendus 3D (ARC+)",
        "Coordination avec les équipes de chantier",
        "Retouches graphiques avec Photoshop",
      ],
    },
    {
      year: "2020",
      title: "Stage — UFOLEP",
      details: [
        "Organisation et encadrement d’activités sportives",
        "Gestion clientèle et planification",
        "Classement et archivage des données sportives",
      ],
    },
  ];

  

  const projetsPersonnels = [
    {
      title: "iCare conseil",
      image: "/images/icare.png",
      url: "https://icare-conseil.com",
    },
    {
      title: "Mastaburger",
      image: "/images/masta.png",
      url: "https://www.mastaburger.com",
    },
    {
      title: "Ultimate conduite",
      image: "/images/Ultimate.png",
      url: "https://ultimateconduite.fr",
    },
    {
      title: "MTT Nettoyage",
      image: "/images/MttNettoyage.jpeg",
      url: "https://www.mttnetoyage.fr/",
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" aria-hidden />, color: "bg-blue-600", url: "https://www.linkedin.com/in/alpha-bah-72a430235/" },
    { name: "GitHub", icon: <Github className="w-5 h-5" aria-hidden />, color: "bg-black", url: "https://github.com/alphix22" },
  ];

  const competencesCles = [
    {
      label: "Data Analysis",
      icon: <BarChart3 className="w-5 h-5" />,
      value: "Python · Pandas · Power BI",
    },
    {
      label: "Machine Learning",
      icon: <Brain className="w-5 h-5" />,
      value: "scikit-learn · PCA · KNN · SVM",
    },
    {
      label: "Bases de données",
      icon: <Database className="w-5 h-5" />,
      value: "SQL · MySQL · MariaDB",
    },
    {
      label: "Développement",
      icon: <Cpu className="w-5 h-5" />,
      value: "React · HTML/CSS · PHP · C/C++",
    },
  ];

  // Utiliser la liste importée depuis `src/data/softSkills.js`


  

  // État du carrousel vidéo
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [iframeLoadedIndex, setIframeLoadedIndex] = useState(null); // pour le chargement paresseux de l'iframe
  const timerRef = useRef(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // L'animation d'entrée est gérée par motion ; configuration de la lecture automatique
    // Utiliser la longueur de projetsPersonnels pour éviter d'obtenir un index hors limites
    if (isPlaying && projetsPersonnels.length > 0) {
      timerRef.current = setInterval(() => {
        setCurrent((c) => (c + 1) % projetsPersonnels.length);
      }, 7000);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, projetsPersonnels.length]);

  // S'assurer que current reste dans les bornes si la liste change
  useEffect(() => {
    if (projetsPersonnels.length === 0) return;
    setCurrent((c) => (c >= projetsPersonnels.length ? 0 : c));
  }, [projetsPersonnels.length]);

  // Fermer la vue À propos avec Échap
  useEffect(() => {
    if (!aboutOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setAboutOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [aboutOpen]);

  

  // Fermer le menu mobile avec Échap
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMobileMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  useEffect(() => {
    // S'assurer que l'iframe de la vidéo actuelle peut être rendue
    setIframeLoadedIndex(current);
  }, [current]);

  const next = () => setCurrent((c) => (c + 1) % projetsPersonnels.length);
  const prev = () => setCurrent((c) => (c - 1 + projetsPersonnels.length) % projetsPersonnels.length);

  const getYoutubeThumb = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  const getYoutubeEmbed = (id) => `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;

  // Accessibilité : gestionnaires clavier
  const onKeyNav = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  return (
    <div className="min-h-screen bg-main text-main antialiased" onKeyDown={onKeyNav} tabIndex={0}>
      {/* Défilement lisse global */}
      <style>{`html{scroll-behavior:smooth} .visually-hidden{position:absolute!important;height:1px;width:1px;overflow:hidden;clip:rect(1px,1px,1px,1px);white-space:nowrap;border:0;padding:0;margin:-1px}`}</style>




  <header className="bg-gradient-to-br from-black/95 via-black/90 to-black/95 shadow-2xl backdrop-blur-sm border-b border-transparent sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.05 }} className="w-12 h-12 rounded-full bg-gradient-to-br from-black/40 to-black/60 flex items-center justify-center ring-accent-30 text-accent font-bold shadow-accent-sm" aria-hidden>
                AB
              </motion.div>
              <div>
                <h1 className="text-xl font-extrabold leading-tight tracking-wide text-accent drop-shadow-lg">
                  {bio.name} <span className="text-sm text-main font-medium">({bio.nickname})</span>
                </h1>
                <p className="text-xs text-muted">Dev — {bio.weightClass} • {bio.nationality}</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Navigation principale">
              <a href="#about" className="hover:text-accent transition" onClick={(e)=>{e.preventDefault(); setAboutOpen(true);}}>À propos</a>
              <a href="#competences" className="hover:text-accent transition" onClick={(e)=>{e.preventDefault(); document.getElementById('competences')?.scrollIntoView({behavior:'smooth'})}}>Compétences</a>
              <a href="#formations" className="hover:text-accent transition" onClick={(e)=>{e.preventDefault(); document.getElementById('formations')?.scrollIntoView({behavior:'smooth'})}}>Formations</a>
              <a href="#timeline" className="hover:text-accent transition" onClick={(e)=>{e.preventDefault(); document.getElementById('timeline')?.scrollIntoView({behavior:'smooth'})}}>Expériences</a>
              <a href="#projects" className="hover:text-accent transition" onClick={(e)=>{e.preventDefault(); document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}>Projets personnels</a>
              <a href="#contact" className="hover:text-accent transition" onClick={(e)=>{e.preventDefault(); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}}>Contact</a>
              <a href="/cv-bah-alpha.pdf" download="cv-bah-alpha.pdf" className="hover:text-accent transition">Télécharger CV</a>
            </nav>

            {/* Menu mobile (bouton + panneau) */}
            <div className="md:hidden">
              <button
                aria-label="Ouvrir le menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((s) => !s)}
                className="px-3 py-2 rounded bg-black/40"
              >
                Menu
              </button>

              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    key="mobile-menu"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="fixed inset-0 z-50"
                  >
                    {/* Arrière-plan (z-40 pour assurer le clic) */}
                    <div className="absolute inset-0 bg-black/60 z-40" onClick={() => setMobileMenuOpen(false)} />

                    {/* Panneau */}
                    <motion.nav
                      initial={{ y: -18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                      className="relative bg-gradient-to-br from-black/95 to-black/90 rounded-b-2xl mx-4 mt-6 p-4 shadow-2xl border border-transparent max-w-md z-50"
                      aria-label="Navigation mobile"
                    >
                      <button
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="Fermer le menu"
                        className="absolute right-4 top-4 bg-black/30 hover:bg-black/50 text-accent rounded-full w-9 h-9 flex items-center justify-center"
                      >✕</button>
                      <div className="flex flex-col gap-3 text-sm font-medium mt-10">
                        <button onClick={() => { setAboutOpen(true); setMobileMenuOpen(false); }} className="text-left hover:text-accent transition">À propos</button>
                        <button onClick={() => { setMobileMenuOpen(false); document.getElementById('formations')?.scrollIntoView({behavior:'smooth'}) }} className="text-left hover:text-accent transition">Formations</button>
                        <button onClick={() => { setMobileMenuOpen(false); document.getElementById('timeline')?.scrollIntoView({behavior:'smooth'}) }} className="text-left hover:text-accent transition">Expériences</button>
                        <button onClick={() => { setMobileMenuOpen(false); document.getElementById('projects')?.scrollIntoView({behavior:'smooth'}) }} className="text-left hover:text-accent transition">Projets personnels</button>
                        <button onClick={() => { setMobileMenuOpen(false); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}) }} className="text-left hover:text-accent transition">Contact</button>
                        <a
                          href="/cv-bah-alpha.pdf"
                          download="cv-bah-alpha.pdf"
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-left hover:text-accent transition"
                        >
                          Télécharger CV
                        </a>
                      </div>
                    </motion.nav>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {aboutOpen && (
          <motion.div
            key="about-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
          >
            {/* Arrière-plan avec flou pour l'harmonie */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setAboutOpen(false)} />

              <motion.article
              role="dialog"
              aria-modal="true"
              aria-label="À propos de Bakari Diallo"
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 28, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="relative w-full max-w-5xl mx-4 bg-gradient-to-br from-black/85 to-black/70 rounded-2xl shadow-2xl border border-transparent text-main overflow-auto max-h-[90vh]"
            >
              <div className="p-6 lg:p-8">
                <button
                  onClick={() => setAboutOpen(false)}
                  aria-label="Fermer"
                  className="absolute right-4 top-4 bg-black/30 hover:bg-black/50 text-accent rounded-full w-9 h-9 flex items-center justify-center"
                >
                  ✕
                </button>

                <div className="prose prose-invert max-w-none">
  <h2 className="text-3xl font-extrabold text-accent mb-4">À propos</h2>

  <p className="text-base leading-relaxed opacity-90 mb-4">
    Mon parcours s’inscrit dans une évolution progressive. Issu d’un Baccalauréat
    Systèmes Numériques, j’ai d’abord acquis des bases solides en informatique,
    notamment dans le développement web, ce qui m’a permis de comprendre les
    fondements techniques des systèmes numériques, des architectures applicatives
    et de la programmation.
  </p>

  <p className="text-base leading-relaxed opacity-90 mb-4">
    Je me suis ensuite spécialisé en Data & Intelligence Artificielle. Cette
    orientation m’a permis de développer des compétences en analyse de données,
    en modélisation et en conception de solutions basées sur l’IA.
  </p>

  <p className="text-base leading-relaxed opacity-90 mb-6">
    Cette double culture, à la fois orientée développement et data, me permet
    aujourd’hui de faire le lien entre les enjeux techniques du développeur et
    les problématiques analytiques du data analyste, facilitant ainsi la
    conception de solutions performantes et pertinentes.
  </p>

  <h2 className="text-xl font-bold text-accent mt-4">Ce qui me motive</h2>
  <ul className="text-sm opacity-90 mb-6 list-disc pl-5">
    <li>Transformer des données brutes en informations utiles</li>
    <li>Comprendre les mécanismes derrière les modèles d’IA</li>
    <li>Travailler sur des problématiques concrètes et mesurables</li>
  </ul>

  <h2 className="text-xl font-bold text-accent mt-4">Mon approche</h2>
  <p className="text-sm opacity-90 mb-3">
    Je privilégie une approche structurée : compréhension du problème, exploration
    des données, modélisation, évaluation et amélioration continue.
  </p>
</div>

              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.main initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* HÉROS / À PROPOS */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="rounded-2xl overflow-hidden shadow-accent-sm bg-gradient-to-r from-black/40 to-black/60 p-6 flex flex-col sm:flex-row items-center gap-6 border border-transparent cursor-pointer"
              role="button"
              aria-label="Ouvrir À propos — Bakari Diallo"
              tabIndex={0}
              onClick={() => setAboutOpen(true)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setAboutOpen(true); } }}
            >

              <img
                src={HERO_SRC}
                alt={`${bio.name} — portrait`}
                loading="lazy"
                onError={(e) => { e.currentTarget.src = FALLBACK_SRC }}
                className="w-48 h-48 object-cover rounded-full ring-accent-30 shadow-accent-sm"
              />

              <div className="flex-1">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-accent drop-shadow-md">{bio.name} <span className="text-lg text-main font-semibold opacity-90">— {bio.nickname}</span></h2>
                <p className="mt-2 text-sm opacity-90">Étudiant en Data et Intelligence Artificielle à l’ECE Paris, je conçois des solutions data et IA à partir de données réelles. Curieux, rigoureux et orienté impact, je développe des projets mêlant analyse, machine learning et visualisation.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                    {bio.roles.map((r) => (<span key={r} className="text-xs px-3 py-1 bg-accent-8 border border-transparent text-accent rounded-full">{r}</span>))}
                  </div>
              </div>
            </motion.div>
          </div>

          <aside
            id="competences"
            className="bg-gradient-to-br from-black/40 to-black/30 rounded-2xl p-5 shadow-lg border border-transparent"
          >
            <h3 className="text-lg font-bold text-accent mb-4">
              Compétences clés
            </h3>

            <div className="space-y-3">
              {competencesCles.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-3 bg-black/40 rounded-lg p-3 hover:bg-accent-8 transition"
                >
                    <div className="text-accent">
                    {c.icon}
                  </div>

                  <div className="flex-1">
                    <div className="text-sm font-semibold">
                      {c.label}
                    </div>
                    <div className="text-xs opacity-80">
                      {c.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </section>

        {/* FORMATIONS */}
  <section id="formations" className="mt-10 bg-gradient-to-r from-black/50 to-black/70 rounded-2xl p-6 border border-transparent shadow-lg">
          <h3 className="text-2xl font-extrabold text-accent">Formations</h3>
          <ul className="mt-4 space-y-3">
            {formations.map((f) => (
              <li
                key={f}
                className="bg-black/20 border border-transparent p-3 rounded-lg hover:bg-accent-8 transition"
              >
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* CHRONOLOGIE ET STYLE */}
        <section id="timeline" className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <motion.div className="bg-gradient-to-br from-black/40 to-black/70 rounded-2xl p-6 border border-transparent shadow-lg">
            <h4 className="text-xl font-bold text-accent">Expériences professionnelles</h4>
              <ol className="mt-4 border-l border-subtle pl-4 space-y-4">
                {experiences.map((exp) => (
                  <motion.li key={exp.title} className="relative" whileHover={{ x: 4 }}>
                    <div className="absolute -left-6 top-2 w-3 h-3 rounded-full text-accent" />
                    <div className="text-sm font-bold text-accent">{exp.year} — {exp.title}</div>
                    <ul className="mt-1 ml-1 list-disc pl-5 text-sm opacity-80 space-y-1">
                      {exp.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </motion.li>
                ))}
              </ol>

                {/* Soft Skills intégré dans la carte Expériences professionnelles */}
                <div className="mt-6 pt-4 border-t border-subtle">
                  <h5 className="text-sm font-semibold text-accent mb-3">Soft Skills & Outils</h5>

                  <motion.div
                    variants={softContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="flex flex-wrap justify-center gap-3"
                  >
                    {softSkills.map((skill) => (
                      <motion.div
                        key={skill}
                        variants={softItem}
                        whileHover={{ scale: 1.06 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="flex items-center gap-2 px-3 py-1.5 bg-black/40 rounded-full border border-subtle hover:border-subtle shadow-sm transition-shadow hover:shadow-accent-sm"
                      >
                        <img
                          src={`/images/fichierSVG/${skill}`}
                          alt={formatName(skill)}
                          className="w-5 h-5 object-contain"
                          loading="lazy"
                        />
                        <span className="text-xs text-muted font-medium whitespace-nowrap">
                          {formatName(skill)}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-black/40 to-black/60 rounded-2xl p-6 border border-transparent shadow-lg"
            whileHover={{ scale: 1.01 }}
          >
            <h4 className="text-xl font-bold text-accent mb-4 text-center">
              Projets académiques
            </h4>

            <div className="space-y-6">
              {projetsAcademiques.map((projet, index) => (
                <div
                  key={index}
                  className="bg-black/40 rounded-xl p-4 hover:bg-accent-5 transition"
                >
                    <h5 className="text-sm font-bold text-accent mb-2">
                    {projet.title}
                  </h5>

                  <ul className="list-disc pl-5 text-sm opacity-85 space-y-1">
                    {projet.description.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>

                  <div className="mt-3 text-xs text-muted italic">
                    Outils : {projet.tools}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
        {/* (section déplacée — intégrée dans la carte Expériences professionnelles) */}

        {/* PROJETS PERSONNELS */}
  <section
    id="projects"
    className="mt-10 bg-gradient-to-r from-black/50 to-black/70 rounded-2xl p-6 border border-transparent shadow-lg"
  >
    <h3 className="text-2xl font-extrabold text-accent text-center">
      Projets personnels
    </h3>

    <p className="mt-2 text-sm opacity-80 text-center max-w-2xl mx-auto">
      Projets concrets réalisés en autonomie, de la conception à la mise en production.
    </p>

    <div className="mt-8 relative max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.a
          key={current}
          href={projetsPersonnels[current].url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -200, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="block bg-black/40 rounded-xl overflow-hidden shadow-lg"
        >
          {/* Image cliquable */}
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={projetsPersonnels[current].image}
              alt={projetsPersonnels[current].title}
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
              loading="lazy"
            />
          </div>

          {/* Infos projet */}
          <div className="p-4 text-center">
            <h4 className="text-lg font-bold text-accent">
              {projetsPersonnels[current].title}
            </h4>
            <p className="mt-1 text-xs opacity-80">
              {projetsPersonnels[current].description}
            </p>
            <span className="inline-block mt-3 text-xs text-accent font-semibold">
              Visiter le projet →
            </span>
          </div>
        </motion.a>
      </AnimatePresence>

      {/* Boutons navigation */}
      <button
        onClick={prev}
        aria-label="Projet précédent"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-accent rounded-full w-10 h-10 flex items-center justify-center shadow-md text-lg"
      >
        ‹
      </button>

      <button
        onClick={next}
        aria-label="Projet suivant"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-accent rounded-full w-10 h-10 flex items-center justify-center shadow-md text-lg"
      >
        ›
      </button>
    </div>
  </section>

        {/* RÉSEAUX SOCIAUX */}
    <section id="contact" className="mt-10 bg-gradient-to-r from-black/40 to-black/50 rounded-2xl p-6 text-center border border-transparent shadow-lg">
      <h3 className="text-2xl font-extrabold mb-6 text-accent">Contact</h3>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0px 6px 24px rgba(212,175,55,0.12)" }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`flex items-center justify-center gap-2 px-6 py-3 ${link.color} text-main rounded-xl font-semibold shadow-md hover:opacity-95 transition-all`}
                aria-label={`Ouvrir ${link.name} — Bakari Diallo`}
              >
                {link.icon}
                <span>{link.name}</span>
              </motion.a>
            ))}
          </div>
        </section>

        <footer className="mt-8 py-6 text-center text-accent opacity-90 text-xs tracking-wide border-t border-transparent">
          © {new Date().getFullYear()} {bio.name} — Portfolio. Tous droits réservés.
        </footer>
      </motion.main>
    </div>
  );
}

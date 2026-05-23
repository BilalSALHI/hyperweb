import React, { useState } from "react";
import { FaInstagram } from "react-icons/fa";

import { motion } from "framer-motion";
import {
  Globe,
  ShoppingCart,
  Smartphone,
  Zap,
  BarChart,
  Settings,
  Camera,
  Clock,
  Target,
  ArrowRight,
  Check,
} from "lucide-react";
import "./App.css";

const App = () => {
  // Animation de base pour simuler le "fade-up" du code original
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Envoi en cours...");

    const formData = new FormData(event.target);

    // 🔑 Web3Forms key
    formData.append("access_key", "b5584007-5839-4291-9060-ea8a9d8ec168");

    // 📌 Sujet email
    formData.append("subject", "🚀 Nouvelle demande client - HyperWeb");

    // 📌 Nom expéditeur
    formData.append("from_name", "HyperWeb - Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("✅ Message envoyé !");
        event.target.reset();
      } else {
        setResult("❌ Erreur lors de l'envoi.");
      }
    } catch (error) {
      setResult("❌ Une erreur est survenue.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-container">
      {/* ── NAV ── */}
      <nav>
        <a href="#" className="logo">
          &lt; Hyper<span>Web &gt;</span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#processus">Processus</a>
          </li>
          <li>
            <a href="#pricing">Tarifs</a>
          </li>
          <li>
            <a href="#contact" className="nav-cta">
              Contactez-nous
            </a>
          </li>
        </ul>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="hero-glow2"></div>

        <div className="hero-badge">Agence Web Professionnelle</div>

        <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>
          Votre <span className="highlight">présence digitale</span>,<br />
          notre expertise
        </motion.h1>

        <motion.p initial="hidden" animate="visible" variants={fadeUp}>
          De la vitrine simple à la boutique e-commerce avancée, HyperWeb
          conçoit des sites web qui convertissent, impressionnent et performent.
        </motion.p>

        <div className="hero-actions">
          <a href="#contact" className="btn-primary">
            Demander un devis gratuit <ArrowRight size={18} />
          </a>
          <a href="#services" className="btn-secondary">
            Découvrir nos services
          </a>
        </div>

        <div className="stats">
          <div className="stat-item">
            <div className="stat-num">30+</div>
            <div className="stat-label">Sites livrés</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">100%</div>
            <div className="stat-label">Clients satisfaits</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">72h</div>
            <div className="stat-label">Délai moyen</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">24/7</div>
            <div className="stat-label">Support disponible</div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL STRIP ── */}
      <div className="social-strip">
        <span className="social-tag-text">Suivez-nous</span>

        <a
          href="https://www.instagram.com/hyper_web_?igsh=MTVsNmUxejN4OHZ6eQ=="
          target="_blank"
          rel="noreferrer"
          className="social-link"
        >
          <div className="s-icon ig-icon">
            <FaInstagram size={27} color="white" />
          </div>
          @hyperweb — Instagram
        </a>
      </div>

      {/* ── SERVICES ── */}
      <section id="services">
        <div className="section-inner">
          <motion.div
            className="services-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="section-tag">Ce que nous faisons</span>
            <h2 className="section-title">
              Tous types de sites web,
              <br />
              du début à la fin
            </h2>
            <p className="section-sub">
              Nous prenons en charge l'intégralité de votre projet web, de la
              conception au lancement.
            </p>
          </motion.div>

          <div className="services-grid">
            <ServiceCard
              icon={<Globe size={24} />}
              title="Site Vitrine"
              desc="Présentez votre activité avec élégance. Design soigné, contenu optimisé et performance maximale pour attirer vos clients."
            />
            <ServiceCard
              icon={<ShoppingCart size={24} />}
              title="E-Commerce"
              desc="Boutiques en ligne complètes avec paiement sécurisé, gestion de stock, et expérience d'achat fluide sur mobile."
            />
            <ServiceCard
              icon={<Smartphone size={24} />}
              title="Design Responsive"
              desc="Chaque site livré est parfaitement adapté à tous les écrans : mobile, tablette et ordinateur."
            />
            <ServiceCard
              icon={<Zap size={24} />}
              title="Landing Page"
              desc="Landing Page Des pages d'atterrissage conçues pour convertir vos visiteurs en clients avec un taux d'engagement maximal."
            />
            <ServiceCard
              icon={<BarChart size={24} />}
              title="Blog & Portail"
              desc="Plateformes de contenu dynamiques avec gestion intégrée, SEO avancé et interface d'administration simple."
            />
            <ServiceCard
              icon={<Settings size={24} />}
              title="Maintenance & Support"
              desc="Nous assurons la mise à jour, la sécurité et l'évolution de votre site pour qu'il reste performant dans le temps."
            />
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section id="processus">
        <div className="section-inner">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="section-tag">Comment ça marche</span>
            <h2 className="section-title">
              Un processus simple
              <br />& transparent
            </h2>
            <p className="section-sub">
              De votre premier message jusqu'au lancement de votre site, en 4
              étapes claires.
            </p>
          </motion.div>

          <div className="process-steps">
            <Step
              num="01"
              title="Consultation gratuite"
              desc="Vous nous expliquez votre projet, vos objectifs et votre vision. Nous répondons à toutes vos questions sans engagement."
            />
            <Step
              num="02"
              title="Conception & Maquette"
              desc="Nous créons une maquette visuelle de votre site. Vous validez le design avant que le développement commence."
            />
            <Step
              num="03"
              title="Développement"
              desc="Notre équipe développe votre site avec les meilleures technologies. Suivi régulier et révisions incluses."
            />
            <Step
              num="04"
              title="Lancement & Livraison"
              desc="Votre site est mis en ligne, testé sur tous les appareils. Nous vous formons à la gestion de votre espace."
            />
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing">
        <div className="section-inner">
          <motion.div
            style={{ textAlign: "center" }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="section-tag">Nos Tarifs</span>
            <h2 className="section-title">
              Des offres adaptées
              <br />à chaque besoin
            </h2>
            <p className="section-sub" style={{ margin: "0 auto" }}>
              Choisissez la formule qui correspond à votre projet. Devis
              personnalisé disponible sur demande.
            </p>
          </motion.div>

          <div className="pricing-grid">
            <PricingCard
              title="Starter"
              desc="Idéal pour démarrer"
              features={[
                "Site vitrine 1–5 pages",
                "Design responsive",
                "Formulaire de contact",
                "Optimisation SEO de base",
                "Livraison 5 jours",
              ]}
            />
            <PricingCard
              title="Pro"
              desc="Pour les entreprises"
              featured={true}
              features={[
                "Site jusqu'à 15 pages",
                "Design premium sur-mesure",
                "Espace d'administration",
                "SEO avancé + Analytics",
                "Intégration réseaux sociaux",
                "Support 3 mois inclus",
              ]}
            />
            <PricingCard
              title="E-Commerce"
              desc="Boutique prête à vendre"
              features={[
                "Boutique en ligne complète",
                "Paiement sécurisé intégré",
                "Gestion des produits & stocks",
                "Tableau de bord vendeur",
                "SEO e-commerce avancé",
                "Support 6 mois inclus",
              ]}
            />
          </div>
          <p className="cta-text">
            💬 Vous avez un projet sur-mesure ?{" "}
            <a href="#contact">Contactez-nous pour un devis personnalisé →</a>
          </p>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact">
        <div className="section-inner">
          <div className="contact-wrap">
            <motion.div
              className="contact-info"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="section-tag">Contact</span>
              <h2 className="section-title">
                Parlons de
                <br />
                votre projet
              </h2>
              <p className="section-sub">
                Remplissez le formulaire et nous vous répondons dans les 24h
                avec une proposition adaptée à vos besoins et à votre budget.
              </p>
              <br></br>

              <ContactDetail
                icon={<FaInstagram size={27} />}
                label="Instagram"
                value={
                  <a
                    href="https://www.instagram.com/hyper_web_?igsh=MTVsNmUxejN4OHZ6eQ=="
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "#c1c1c1c6", textDecoration: "none" }}
                  >
                    @hyperweb
                  </a>
                }
              />

              <ContactDetail
                icon={<Clock size={18} />}
                label="Réponse rapide"
                value="Sous 24h garantie"
              />

              <ContactDetail
                icon={<Target size={18} />}
                label="Devis gratuit"
                value="Sans engagement"
              />
            </motion.div>

            <motion.form
              onSubmit={onSubmit}
              className="contact-form"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp} // Assurez-vous que fadeUp est défini dans votre fichier
            >
              <div className="form-row">
                <div className="form-group">
                  <label>Prénom *</label>
                  <input
                    type="text"
                    name="Prenom :"
                    placeholder="Votre prénom"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nom *</label>
                  <input
                    type="text"
                    name="Nom :"
                    placeholder="Votre nom"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email ou WhatsApp *</label>
                <input
                  type="text"
                  name="Contact :"
                  placeholder="votre@email.com ou +212 6XX..."
                  required
                />
              </div>

              <div className="form-group">
                <label>Type de site souhaité *</label>
                <select name="Type_Projet :" required>
                  <option value="">— Choisissez une option —</option>
                  <option value="Site vitrine">Site vitrine</option>
                  <option value="Boutique e-commerce :">
                    Boutique e-commerce
                  </option>
                  <option value="Landing page">Landing page</option>
                  <option value="Blog / Portail">Blog / Portail</option>
                  <option value="Site sur-mesure">Site sur-mesure</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div className="form-group">
                <label>Décrivez votre projet *</label>
                <textarea
                  name="Message :"
                  placeholder="Décrivez votre activité, vos objectifs, et ce que vous attendez de votre site..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="form-submit"
                disabled={isSubmitting}
                style={{
                  background: result.includes("✅") ? "#16a34a" : "",
                  transition: "all 0.3s ease",
                }}
              >
                {isSubmitting ? "Envoi..." : result || "Envoyer ma demande →"}
              </button>
              <p class="form-note">Réponse garantie sous 24h ouvrables</p>
            </motion.form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <a href="#" className="logo">
          &lt;/ Hyper<span>Web &gt;</span>
        </a>
        <ul className="footer-links">
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#processus">Processus</a>
          </li>
          <li>
            <a href="#pricing">Tarifs</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <span className="footer-copy">
          © 2026 HyperWeb — Tous droits réservés
        </span>
      </footer>
    </div>
  );
};

/* SOUS-COMPOSANTS */
const ServiceCard = ({ icon, title, desc }) => (
  <motion.div
    className="service-card"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
  >
    <div className="service-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{desc}</p>
    <span className="service-arrow">En savoir plus →</span>
  </motion.div>
);

const Step = ({ num, title, desc }) => (
  <motion.div
    className="step-card"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
  >
    <div className="step-num">{num}</div>
    <div className="step-bar"></div>
    <div className="step-title">{title}</div>
    <div className="step-desc">{desc}</div>
  </motion.div>
);

const PricingCard = ({ title, price, desc, features, featured }) => (
  <div className={`pricing-card ${featured ? "featured" : ""}`}>
    {featured && <div className="featured-tag">⭐ Le plus populaire</div>}
    <div className="plan-name">{title}</div>
    <p className="plan-desc">{desc}</p>
    <ul className="plan-features">
      {features.map((f, i) => (
        <li key={i}>{f}</li>
      ))}
    </ul>
    <a
      href="#contact"
      className={`plan-btn ${featured ? "plan-btn-filled" : "plan-btn-outline"}`}
    >
      Choisir {title}
    </a>
  </div>
);

const ContactDetail = ({ icon, label, value }) => (
  <div className="contact-detail">
    <div className="contact-detail-icon">{icon}</div>
    <div>
      <div
        style={{ fontWeight: 500, color: "var(--white)", fontSize: "0.9rem" }}
      >
        {label}
      </div>
      <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{value}</div>
    </div>
  </div>
);

export default App;

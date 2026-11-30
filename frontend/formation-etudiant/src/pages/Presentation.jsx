import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {
  FaGraduationCap,
  FaLaptopCode,
  FaCertificate,
  FaArrowRight,
  FaBusinessTime,
  FaCheckCircle
} from 'react-icons/fa';
import formationImg from '../assets/formationEtud.png';
import './Presentation.css';

export default function Presentation() {
  const [formations, setFormations] = useState([]);

  useEffect(() => {
    const fetchFormations = async () => {
      try {
        const res = await axios.get("http://localhost:5000/formation");
        setFormations(res.data);
      } catch (err) {
        console.error("Erreur lors du chargement des formations :", err);
      }
    };
    fetchFormations();
  }, []);

  return (
    <div className="presentation-page">
      <section className="hero-section">
        <div className="hero-wrapper">
        <div className="hero-text">
        <span className="hero-badge">Plateforme E-Learning & Formation</span>
       <h1 className="hero-title">
       Développez vos compétences et accélérez votre carrière professionnelle
       </h1>
       <p className="hero-description">
       <strong>FormationEtudiant</strong> est une plateforme dédiée à l'apprentissage moderne. 
      Accédez à des parcours structurés, encadrés par des professionnels, et suivez votre évolution en toute simplicité.
     </p>

     <div className="hero-actions">
     <Link to="/FormationDetail" className="btn-hero-primary"> Découvrir nos formations <FaArrowRight />
     </Link>
     <Link to="/contact" className="btn-hero-secondary"> Nous contacter </Link>
      </div>
      </div>

    <div className="hero-visual">
    <img src={formationImg} alt="Présentation FormationEtudiant" className="hero-image" />
     </div>
    </div>
      </section>

      <section className="stats-bar">
       <div className="stats-wrapper">
      <div className="stat-box">
      <h3>{formations.length > 0 ? `${formations.length}+` : "15+"}</h3>
            <p>Formations disponibles</p>
          </div>
          <div className="stat-box">
            <h3>100%</h3>
            <p>En ligne & accessible</p>
          </div>
          <div className="stat-box">
            <h3>24/7</h3>
            <p>Accès à votre espace</p>
          </div>
          <div className="stat-box">
            <h3>Certifié</h3>
            <p>Parcours qualifiants</p>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-container">
          <div className="section-header-center">
            <h2>Pourquoi choisir notre plateforme ?</h2>
            <p>Une approche pédagogique pensée pour la réussite de chaque étudiant</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
           <FaLaptopCode />
              </div>
              <h3>Contenu Pratique & Actuel</h3>
              <p> Des programmes conçus autour des technologies et compétences les plus recherchées sur le marché du travail.  </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FaGraduationCap />
              </div>
              <h3>Encadrement Pédagogique</h3>
              <p>
                Un suivi clair et structuré pour vous accompagner étape par étape tout au long de votre apprentissage.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FaCertificate />
              </div>
              <h3>Gestion Simplifiée</h3>
              <p>
                Consultez facilement les durées, les programmes détaillés et organisez votre parcours depuis votre espace étudiant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {formations.length > 0 && (
        <section className="preview-formations-section">
          <div className="section-container">
            <div className="preview-header">
              <div>
                <h2>Nos Formations à la Une</h2>
                <p>Un aperçu des parcours récemment ajoutés par notre équipe</p>
              </div>
              <Link to="/FormationDetail" className="link-see-all">
               Voir tout le catalogue <FaArrowRight />
              </Link>
            </div>

            <div className="preview-grid">
              {formations.slice(0, 3).map((item) => (
              <article key={item._id} className="preview-card">
             <div className="preview-media">
             <img src={ item.image
             ? `http://localhost:5000/uploads/images/${item.image}` : formationImg } alt={item.title}
             onError={(e) => { e.target.src = formationImg; }} />
       </div>
      <div className="preview-body">
       <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="preview-footer">
       <span className="preview-badge">
       <FaBusinessTime /> {item.time || "Non précisée"}
       </span>
      </div>
     </div>
      </article>
       ))}
       </div>
      </div>
    </section>
      )}

      <section className="cta-section">
     <div className="cta-box">
      <h2>Prêt à commencer votre parcours ?</h2>
      <p>  Rejoignez dès maintenant nos étudiants et explorez l'ensemble des formations disponibles.</p>
     <div className="cta-checklist">
     <span><FaCheckCircle /> Inscription rapide</span>
    <span><FaCheckCircle /> Catalogue mis à jour</span>
     <span><FaCheckCircle /> Support dédié</span>
   </div>
  <Link to="/contact" className="btn-cta-white">
  Contacter l'administration
   </Link>
   </div>
  </section>
    </div>
  );
}
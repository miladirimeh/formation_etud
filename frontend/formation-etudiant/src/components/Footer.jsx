import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
return (
<footer className="bg-dark text-light pt-5 pb-3 mt-auto">
  <div className="container">
    <div className="row gy-4 pb-4 border-bottom border-secondary">
      <div className="col-md-4">
       <h4 className="fw-bold text-white mb-3">FormationEtudiant</h4>
        <p className="text-secondary small"> Plateforme de gestion et de suivi des formations pour les étudiants et formateurs.</p>
       </div>

        <div className="col-md-4">
          <h5 className="fw-semibold text-white mb-3">Navigation</h5>
          <ul className="list-unstyled d-flex flex-column gap-2">
          <li><Link to="/" className="text-decoration-none text-light opacity-75">Accueil</Link>
          </li>
          <li><Link to="/FormationDetail" className="text-decoration-none text-light opacity-75">Catalogue des Formations</Link>
          </li>
          <li><Link to="/contact" className="text-decoration-none text-light opacity-75">Contact</Link>
          </li>
          </ul>
          </div>

          <div className="col-md-4">
          <h5 className="fw-semibold text-white mb-3">Contactez-nous</h5>
          <ul className="list-unstyled d-flex flex-column gap-2 text-light opacity-75 small">
          <li className="d-flex align-items-center gap-2">
          <FaPhoneAlt className="text-primary" />
          <span>(+216) 71 123 456</span>
          </li>
          <li className="d-flex align-items-center gap-2">
          <FaMapMarkerAlt className="text-primary" />
          <span>Hammam Lif, Ben Arous, Tunis</span>
          </li>
          <li className="d-flex align-items-center gap-2">
          <FaEnvelope className="text-primary" />
          <span>contact@formation-etudiant.tn</span>
          </li>
          <li className="mt-1">
          <Link to="/contact" className="text-decoration-none text-info fw-semibold">Assistance & Support &rarr;</Link>
          </li>
          </ul>
          </div>
          </div>

        <div className="text-center pt-3">
        <p className="text-secondary small mb-0">&copy; {new Date().getFullYear()} FormationEtudiant. Tous droits réservés.
        </p>
        </div>
      </div>
    </footer>
  );
}
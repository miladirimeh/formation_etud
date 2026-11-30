import React, { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export default function FavFormation() {
  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  const [name, setName] = useState("");
  const [email, setEmail] = useState(user?.email || "");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setSubject("");
    setMessage("");
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container py-5">
      <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
        <h1 className="fw-bold text-dark mb-2">Contactez-nous</h1>
        <p className="text-muted">
          Une question sur une formation, votre inscription ou votre espace étudiant ? Notre équipe est à votre écoute.
        </p>
      </div>

      <div className="row g-4 align-items-stretch">
      <div className="col-lg-5">
      <div className="card bg-primary text-white border-0 shadow-sm h-100 rounded-3">
     <div className="card-body p-4 d-flex flex-column justify-content-between">
     <div>
       <h3 className="fw-bold mb-2">Nos Coordonnées</h3>
        <p className="text-white-50 small mb-4"> Retrouvez ici toutes les informations pour joindre directement l'administration. </p>

      <div className="d-flex align-items-start gap-3 mb-4">
     <div className="bg-white bg-opacity-25 p-3 rounded-3 d-flex align-items-center justify-content-center">
     <FaMapMarkerAlt size={18} />
     </div>
     <div>
    <h6 className="fw-semibold mb-1">Adresse</h6>
    <p className="small text-white-50 mb-0">Hammam Lif, Tunis, Ben Arous</p>
   </div>
  </div>

 <div className="d-flex align-items-start gap-3 mb-4">
  <div className="bg-white bg-opacity-25 p-3 rounded-3 d-flex align-items-center justify-content-center">
   <FaPhoneAlt size={18} />
    </div>
      <div>
      <h6 className="fw-semibold mb-1">Téléphone</h6>
       <p className="small text-white-50 mb-0">(+216) 71123456</p>
       </div>
       </div>

       <div className="d-flex align-items-start gap-3 mb-4">
      <div className="bg-white bg-opacity-25 p-3 rounded-3 d-flex align-items-center justify-content-center">
       <FaEnvelope size={18} />
       </div>
       <div>
      <h6 className="fw-semibold mb-1">Email</h6>
      <p className="small text-white-50 mb-0">contact@formation-etudiant.tn</p>
     </div>
     </div>

    <div className="d-flex align-items-start gap-3">
     <div className="bg-white bg-opacity-25 p-3 rounded-3 d-flex align-items-center justify-content-center">
     <FaClock size={18} />
     </div>
    <div>
    <h6 className="fw-semibold mb-1">Horaires d'ouverture</h6>
   <p className="small text-white-50 mb-0">Lundi - Vendredi : 08h30 à 17h00</p>
   </div>
   </div>
  </div>
  </div>
  </div>
   </div>

   <div className="col-lg-7">
     <div className="card bg-white border-0 shadow-sm h-100 rounded-3">
      <div className="card-body p-4">
      <form onSubmit={handleSubmit}>
       <div className="mb-3">
       <label className="form-label fw-semibold">Nom complet</label>
       <input type="text" className="form-control" placeholder="Votre nom et prénom" value={name}
        onChange={(e) => setName(e.target.value)} required />
       </div>

       <div className="mb-3">
      <label className="form-label fw-semibold">Adresse Email</label>
     <input type="email" className="form-control" placeholder="exemple@email.com" value={email}
     onChange={(e) => setEmail(e.target.value)} required  />
      </div>

     <div className="mb-3">
     <label className="form-label fw-semibold">Sujet</label>
      <input type="text" className="form-control" placeholder="Ex: Demande d'information sur une formation" value={subject}
      onChange={(e) => setSubject(e.target.value)} required />
     </div>

     <div className="mb-4">
     <label className="form-label fw-semibold">Message</label>
     <textarea rows="4" className="form-control" placeholder="Écrivez votre message ici..."
     value={message} onChange={(e) => setMessage(e.target.value)} required />
     </div>

     <button type="submit" className="btn btn-primary w-100 fw-semibold py-2"> Envoyer le message </button>

     {submitted && (
     <div className="alert alert-success mt-3 mb-0 text-center small" role="alert">
      Votre message a bien été envoyé ! Nous vous répondrons dans les plus brefs délais.
     </div>
     )}
    </form>
     </div>
     </div>
     </div>
    </div>
    </div>
  );
}
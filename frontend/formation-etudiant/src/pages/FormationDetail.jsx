import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { FaBusinessTime, FaSearch, FaTimes } from "react-icons/fa";

export default function FormationDetail() {
  const allFormations = useLoaderData() || [];
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFormations = allFormations.filter((item) => {
  const query = searchTerm.toLowerCase().trim();
  return (
  item.title?.toLowerCase().includes(query) ||
  item.description?.toLowerCase().includes(query)
  );
  });

  return (
  <div className="bg-light py-5 min-vh-100">
  <div className="container">
  <div className="card shadow-sm border-0 mb-4">
  <div className="card-body p-4">
   <div className="row g-3 align-items-center justify-content-between">
   <div className="col-md-6">
  <h2 className="fw-bold text-dark mb-1">Catalogue des Formations</h2>
   </div>

   <div className="col-md-6">
    <div className="input-group ms-md-auto" style={{ maxWidth: "350px" }}>
    <span className="input-group-text bg-white text-muted border-end-0">
     <FaSearch />
    </span>
     <input type="text" className="form-control border-start-0" placeholder="Rechercher une formation..."
       value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
       {searchTerm && (
      <button type="button" className="btn btn-outline-secondary border-start-0"
       onClick={() => setSearchTerm("")} title="Effacer" >
      <FaTimes />
     </button>
     )}
    </div>
   </div>
  </div>
 </div>
 </div>

        {filteredFormations.length === 0 ? (
          <div className="card shadow-sm border-0">
           <div className="card-body text-center py-5">
           <p className="text-muted mb-3">  Aucune formation trouvée pour « {searchTerm} ». </p>
          <button type="button" className="btn btn-primary fw-semibold" onClick={() => setSearchTerm("")} >
           Afficher toutes les formations
          </button>
          </div>
          </div>
           ) : (
          <div className="row g-4">
            {filteredFormations.map((item) => (
              <div key={item._id} className="col-md-6 col-lg-4">
              <article className="card h-100 shadow-sm border-0 overflow-hidden">{item.image && (
              <img src={`http://localhost:5000/uploads/images/${item.image}`} alt={item.title} className="card-img-top"
               style={{ height: "190px", objectFit: "cover" }} />
             )}

         <div className="card-body d-flex flex-column p-4">
         <h5 className="card-title fw-bold text-dark mb-2"> {item.title} </h5>{item.description && (
         <p className="card-text text-muted small flex-grow-1 mb-3" style={{display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }} >
             {item.description} </p>
          )}

         <div className="pt-3 border-top d-flex align-items-center justify-content-between mt-auto">
         <span className="badge bg-primary-subtle text-primary border border-primary-subtle d-inline-flex align-items-center gap-2 px-3 py-2">
        <FaBusinessTime /> {item.time || "Non précisée"}
       </span>
       </div>
       </div>
       </article>
      </div>
     ))}
     </div>
     )}
    </div>
    </div>
  );
}
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [formations, setFormations] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [time, setTime] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [editId, setEditId] = useState(null);
  const fileInputRef = useRef(null);
  const token = localStorage.getItem("token");

  const fetchFormations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/formation");
      setFormations(res.data);
    } catch (err) {
      console.error("Erreur chargement :", err);
    }
  };

  useEffect(() => {
    fetchFormations();
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview(null);
    }
  };

  const resetForm = () => {
    setEditId(null);
    setTitle("");
    setDescription("");
    setTime("");
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) { 
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("time", time);
    if (file) {
      formData.append("file", file);
    }

  const config = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/formation/${editId}`, formData, config);
      } else {
        await axios.post("http://localhost:5000/formation", formData, config);
      }
      resetForm();
      fetchFormations();
    } catch (err) {
      console.error("Erreur enregistrement :", err);
      alert(err.response?.data?.error || err.response?.data?.message || "Erreur lors de l'enregistrement");
    }
  };

  const handleEdit = (formation) => {
    setEditId(formation._id);
    setTitle(formation.title);
    setDescription(formation.description);
    setTime(formation.time || "");
    setFile(null);
    setPreview(formation.image ? `http://localhost:5000/uploads/images/${formation.image}` : null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette formation ?")) return;
    try {
      await axios.delete(`http://localhost:5000/formation/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchFormations();
    } catch (err) {
      alert(err.response?.data?.error || "Erreur lors de la suppression");
    }
  };

  return (
    <div className="container py-5">
      <h1 className="fw-bold text-center text-dark mb-4">
        Gestion des Formations (Admin)
      </h1>

      <div className="card shadow-sm border-0 mx-auto mb-5" style={{ maxWidth: "650px" }}>
      <div className="card-body p-4">
      <h4 className="card-title fw-semibold border-bottom pb-3 mb-4">
      {editId ? "Modifier la formation" : "Ajouter une nouvelle formation"}
      </h4>

      <form onSubmit={handleSubmit}>
      <div className="mb-3">
      <label className="form-label fw-semibold">Titre</label>
      <input type="text" className="form-control" placeholder="Titre de la formation" value={title}
       onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Description</label>
          <textarea rows="3" className="form-control" placeholder="Description détaillée de la formation"
            value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Durée</label>
          <input type="text" className="form-control" placeholder="Durée (ex: 5 mois)" value={time}
            onChange={(e) => setTime(e.target.value)} />
          </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Image de la formation</label>
          <input ref={fileInputRef} type="file" name="file" accept="image/*" className="form-control"
                onChange={handleFileChange}/>
        </div>

         {preview && (
        <div className="mb-3">
        <img src={preview} alt="Aperçu" className="img-thumbnail rounded" style={{ width: "180px", height: "115px", objectFit: "cover" }}/>
        </div>
         )}

         <div className="d-flex gap-2 mt-4">
         <button type="submit" className="btn btn-primary flex-grow-1 fw-semibold py-2">
         {editId ? "Mettre à jour" : "Ajouter la formation"}
         </button>
         {editId && (
          <button type="button" onClick={resetForm} className="btn btn-outline-secondary fw-semibold px-4">
           Annuler </button>
          )}
          </div>
          </form>
        </div>
      </div>

      <hr className="my-5" />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark mb-0">Liste des formations</h3>
        
      </div>

      <div className="row g-4">
        {formations.map((item) => (
       <div key={item._id} className="col-md-6 col-lg-4">
       <div className="card h-100 shadow-sm border-0">
         {item.image && (
      <img src={`http://localhost:5000/uploads/images/${item.image}`} alt={item.title} className="card-img-top"
         style={{ height: "180px", objectFit: "cover" }} />
        )}

      <div className="card-body d-flex flex-column">
       <h5 className="card-title fw-bold text-dark">{item.title}</h5>
        <p className="card-text text-muted small flex-grow-1">{item.description}</p>
       {item.time && (
      <div className="mb-3">
      <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2">
        Durée : {item.time} </span>
       </div>
       )}

       <div className="d-flex gap-2 pt-3 border-top">
       <button onClick={() => handleEdit(item)}  className="btn btn-warning btn-sm flex-grow-1 fw-semibold" >
         Modifier </button>
      <button onClick={() => handleDelete(item._id)} className="btn btn-danger btn-sm flex-grow-1 fw-semibold" >
        Supprimer </button>
     </div>
     </div>
     </div>
     </div>
      ))}
      </div>
    </div>
  );
}
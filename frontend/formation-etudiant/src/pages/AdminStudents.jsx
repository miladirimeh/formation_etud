import React, { useState, useEffect } from 'react'
import axios from 'axios';

export default function AdminStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [dateFilter, setDateFilter] = useState("all")
  const [sortOrder, setSortOrder] = useState("newest")

  const token = localStorage.getItem("token")
  const authHeaders = { headers: { Authorization: `Bearer ${token}` } }

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/students", authHeaders)
      setStudents(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Impossible de charger les étudiants")
    } finally {
      setLoading(false)
    }};

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDeleteStudent = async (id, email) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer l'étudiant ${email} ?`)) return;
    try {
      await axios.delete(`http://localhost:5000/user/${id}`, authHeaders);
      setStudents((prev) => prev.filter((student) => student._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || "Erreur lors de la suppression");
    }
  };

  const filteredStudents = students.filter((student) => {
  const matchesSearch = student.email.toLowerCase().includes(searchTerm.toLowerCase().trim());
  if (dateFilter === "all" || !student.createdAt) return matchesSearch;
  const createdDate = new Date(student.createdAt);
  const now = new Date();
  if (dateFilter === "today") {
  const isToday = createdDate.toDateString() === now.toDateString();
  return matchesSearch && isToday;
      }

      if (dateFilter === "month") {
        const isSameMonth =
          createdDate.getMonth() === now.getMonth() &&
          createdDate.getFullYear() === now.getFullYear();
        return matchesSearch && isSameMonth;
      }

      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === "az") {
        return a.email.localeCompare(b.email);
      }
      if (sortOrder === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  const handleResetFilters = () => {
    setSearchTerm("");
    setDateFilter("all");
    setSortOrder("newest");
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary mb-2" role="status"></div>
        <p className="text-muted">Chargement des étudiants...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <h1 className="fw-bold text-dark mb-0">Gestion des Étudiants</h1>
        <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill fs-6 px-3 py-2">
          {filteredStudents.length} / {students.length} affichés</span>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="card shadow-sm border-0 mb-4">
       <div className="card-body">
       <div className="row g-3 align-items-center">
       <div className="col-md-5">
       <input type="text" className="form-control" placeholder="Rechercher par email..."  value={searchTerm}
         onChange={(e) => setSearchTerm(e.target.value)} />
        </div>

        <div className="col-md-3">
        <select className="form-select" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} >
        <option value="all">Toutes les dates</option>
       <option value="today">Inscrits aujourd'hui</option>
       <option value="month">Inscrits ce mois-ci</option>
       </select>
       </div>

      <div className="col-md-3">
     <select className="form-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} >
    <option value="newest">Plus récents d'abord</option>
    <option value="oldest">Plus anciens d'abord</option>
   <option value="az">Ordre alphabétique (A - Z)</option>
   </select>
   </div>

   {(searchTerm || dateFilter !== "all" || sortOrder !== "newest") && (
   <div className="col-md-1 d-grid">
   <button onClick={handleResetFilters} className="btn btn-outline-secondary" title="Réinitialiser les filtres" >
     Reset
    </button>
   </div>
   )}
   </div>
   </div>
   </div>

   {filteredStudents.length === 0 ? (
   <div className="card shadow-sm border-0">
   <div className="card-body text-center py-5 text-muted">
   Aucun étudiant ne correspond à votre recherche.
   </div>
   </div> ) : ( <div className="card shadow-sm border-0 overflow-hidden">
   <div className="table-responsive">
   <table className="table table-hover align-middle mb-0">
    <thead className="table-light">
    <tr>
  <th className="ps-4">Email de l'étudiant</th>
   <th>Rôle</th>
   <th>Date d'inscription</th>
  <th className="text-end pe-4">Actions</th>
 </tr>
 </thead>
 <tbody>
    {filteredStudents.map((student) => (
   <tr key={student._id}>
  <td className="ps-4 fw-medium text-dark">{student.email}</td>
   <td>
  <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1 text-capitalize">
   {student.role}  </span>
  </td>
  <td className="text-muted">
   {student.createdAt  ? new Date(student.createdAt).toLocaleDateString() : "N/A"}
   </td>
   <td className="text-end pe-4">
   <button onClick={() => handleDeleteStudent(student._id, student.email)} className="btn btn-outline-danger btn-sm fw-semibold" >
    Supprimer </button>
   </td>
   </tr>
   ))}
 </tbody>
 </table>
 </div>
</div>
 )}
  </div>
  );
}
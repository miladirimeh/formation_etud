import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function InputForm({ setIsOpen }) {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [isSignUp, setIsSignUp] = useState(false);
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);
const navigate = useNavigate();
const handleOnSubmit = async (e) => {
 e.preventDefault();
 setError("");
  setLoading(true);
const endpoint = isSignUp ? "signUp" : "login";
    try {
    const res = await axios.post(`http://localhost:5000/${endpoint}`, 
    {email, password,});
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    setIsOpen();
    navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "Email ou mot de passe incorrect");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleOnSubmit} className="p-3 mx-auto" style={{ maxWidth: "400px" }}>
      <h3 className="fw-bold text-center text-dark mb-4">
        {isSignUp ? "Créer un compte" : "Se connecter"}
      </h3>

    <div className="mb-3">
      <label className="form-label fw-semibold">Email</label>
      <input type="email" className="form-control" placeholder="exemple@email.com" value={email} 
       required onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold">Mot de passe</label>
        <input type="password" className="form-control" placeholder="Votre mot de passe" value={password}
          required onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error !== "" && (
      <div className="alert alert-danger py-2 text-center small" role="alert"> {error} </div>
      )}

      <button type="submit" className="btn btn-primary w-100 fw-semibold py-2 mt-2" disabled={loading}>
        {loading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            Chargement...
          </> ) : ( isSignUp ? "Sign Up" : "Login")
          }
      </button>
      <p className="text-center text-primary small fw-medium mt-3 mb-0" style={{ cursor: "pointer" }}
        onClick={() => {
          setIsSignUp((prev) => !prev);
          setError(""); }}>
        {isSignUp ? "Vous avez déjà un compte ? Se connecter" : "Créer un nouveau compte"}
      </p>
    </form>
  );
}
// src/App.tsx
import React, { useState } from "react";
import { Usuario } from "./models/Usuario";
import { Administrador } from "./models/Administrador";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [codigo, setCodigo] = useState("");
  const [tipo, setTipo] = useState<"usuario" | "admin">("usuario");
  const [resultado, setResultado] = useState("");

  const autenticar = () => {
    if (tipo === "usuario") {
      const user = new Usuario(nome, email);
      const ok = user.autenticar(senha);
      setResultado(ok ? "Usuário autenticado!" : "Senha incorreta.");
    } else {
      const admin = new Administrador(nome, email);
      const ok = admin.autenticarAdministrador(senha, codigo);
      setResultado(ok ? "Administrador autenticado!" : "Falha na autenticação.");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <select value={tipo} onChange={(e) => setTipo(e.target.value as "usuario" | "admin")}>
        <option value="usuario">Usuário</option>
        <option value="admin">Administrador</option>
      </select>

      <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} type="password" />
      {tipo === "admin" && (
        <input placeholder="Código de Segurança" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
      )}

      <button onClick={autenticar}>Autenticar</button>
      <p>{resultado}</p>
    </div>
  );
}

export default App;

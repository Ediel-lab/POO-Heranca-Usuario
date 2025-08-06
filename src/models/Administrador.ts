// src/models/Administrador.ts
import { Usuario } from "./Usuario";

export class Administrador extends Usuario {
  codigoSeguranca: string;

  constructor(nome: string, email: string) {
    super(nome, email);
    this.codigoSeguranca = "abc"; // padrão
  }

  autenticarAdministrador(senha: string, codigo: string): boolean {
    return super.autenticar(senha) && this.codigoSeguranca === codigo;
  }
}

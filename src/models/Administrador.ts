// src/models/Administrador.ts
import { Usuario } from "./Usuario";

export class Administrador extends Usuario {
  codigoSeguranca: string;

  constructor(nome: string, email: string) {
    super(nome, email);
    this.codigoSeguranca = "abc"; // valor padrão
  }

  autenticarAdministrador(senha: string, codigo: string): boolean {
    const senhaCorreta = this.autenticar(senha);
    const codigoCorreto = this.codigoSeguranca === codigo;
    return senhaCorreta && codigoCorreto;
  }
}

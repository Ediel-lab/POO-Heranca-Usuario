// src/models/Usuario.ts
export class Usuario {
  nome: string;
  email: string;
  protected senha: string;

  constructor(nome: string, email: string) {
    this.nome = nome;
    this.email = email;
    this.senha = "1223"; // senha padrão
  }

  autenticar(senha: string): boolean {
    return this.senha === senha;
  }
}

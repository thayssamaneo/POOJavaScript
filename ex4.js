class Funcionario {
  #nome;
  #salario;
  #cargo;

  constructor(nome, salario, cargo) {
    this.#nome = nome;
    this.#salario = salario;
    this.#cargo = cargo;
  }
  exibirInfo() {
    console.log(
      `Nome: ${this.#nome}\nSalário: ${this.#salario}\nCargo: ${this.#cargo}`,
    );
  }

  aumentarSalario(porcentagem) {
    if (porcentagem <= 0) {
      console.log("Porcentagem inválida!");
      return;
    }
    this.salario += (this.salario * porcentagem) / 100;
  }
}
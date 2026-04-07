class Veiculo {
  #marca;
  #modelo;
  #ano;

  constructor(marca, modelo, ano) {
    this.#marca = marca;
    this.#modelo = modelo;
    this.#ano = ano;
  }

  get getMarca() {
    return this.#marca;
  }
  get getModelo() {
    return this.#modelo;
  }
  get getAno() {
    return this.#ano;
  }

  exibirInfo() {
    console.log(
      `Marca: ${this.#marca}\nModelo: ${this.#modelo}\nAno: ${this.#ano}`,
    );
  }
}

class Carro extends Veiculo {
  #QuantPortas;

  constructor(marca, modelo, ano, quantPortas) {
    super(marca, modelo, ano);

    this.#QuantPortas = quantPortas;
  }

  exibirInfo() {
    super.exibirInfo();
    console.log(`Quantidade de Portas: ${this.#QuantPortas}`);
  }
}

let carro1 = new Carro("Toyota", "SUV", 2012, 4)
carro1.exibirInfo();
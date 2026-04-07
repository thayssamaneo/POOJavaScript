class ContaBancaria{
    #titular;
    #saldo;

    constructor(titular, saldo){
        this.#titular = titular;
        this.#saldo = saldo;
    }

    get getTitular(){
        return this.#titular;
    }
    get getSaldo(){
        return this.#saldo;
    }

    exibirSaldo(){
        console.log(`Titular: ${this.#titular}\nSaldo: ${this.#saldo}`);
    }

    depositar(valor){
        return this.#saldo += valor;
    }

    sacar(valor){
        if (valor <= this.#saldo){
            return this.#saldo -= valor;
        } else{
            console.log("Saldo insuficiente para saque.")
        }
    }
}

let conta = new ContaBancaria("Maria", 100);
conta.exibirSaldo();
conta.depositar(100);
conta.exibirSaldo();
conta.sacar(150);
conta.exibirSaldo();
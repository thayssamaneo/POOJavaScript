class Produto{
    nome;
    preco;
    estoque;

    constructor(nome, preco, estoque){
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    get getNome(){
        return this.nome;
    }
    get getPreco(){
        return this.preco;
    }
    get getEstoque(){
        return this.estoque;
    }

    exibirInfo(){
        console.log(`Nome: ${this.nome}\nPreço: ${this.preco}\nEstoque: ${this.estoque}`);
    }
    
    vender(quantidade){
        if (this.estoque<quantidade){
            console.log("Estoque insuficiente para venda.");
            return;
        }
        return this.estoque -= quantidade;
    }

    repor(quantidade){
        return this.estoque += quantidade;
    }
}

let produto1 = new Produto("batata", 4, 300)
produto1.exibirInfo();
produto1.vender(100);
produto1.exibirInfo();
produto1.repor(200);
produto1.exibirInfo();
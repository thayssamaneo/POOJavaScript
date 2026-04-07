// Estudos de POO em JavaScript
// Diferença entre procedural e POO

//declaração de uma variável em procedural

// let produto1 = {
//     nome: "Impressora",
//     preco: 1000,
//     marca: "HP",
//     disponivel: true,
//     desconto: function(){
//         return this.preco *0.1; // desconto de 10% quando solicitado
//     }
// } //coleção

// let produto2 = {
//     nome: "WebCam",
//     preco: 550,
//     marca: "MultiLaser",
//     disponivel: false,
//     desconto: function(){
//         return this.preco *0.2; // desconto de 20% quando solicitado
//     }
// } //coleção

// // Imprimindo informações do produto
// console.log(`Produto: ${produto1.nome},\nPreço: ${produto1.preco},\nMarca: ${produto1.marca},\nDisponível: ${produto1.disponivel ? "Sim" : "Não"}\nDesconto: ${produto1.disponivel ? produto1.desconto() : ""}`); // operador ternario

// DECLARAÇÃO DE UMA CLASSE PARA A CRIAÇÃO DE UM OBJ (PRODUTO) USANDO POO

class Produto{
    // atributos
    nome;
    preco;
    marca;
    disponivel;

    // métodos
    // construtor
    constructor(nome, preco, marca, disponibilidade){
        this.nome = nome;
        this.preco = preco;
        this.marca = marca;
        this.disponivel = disponibilidade;
    }

    // método para aplicar desconto
    desconto(){
        return this.preco * 0.1; // 10% de desconto
    }
    toString(){
        return `Produto: ${this.nome},\nPreço: ${this.preco},\nMarca: ${this.marca},\nDisponível: ${this.disponivel ? "Sim" : "Não"}\nDesconto: ${this.disponivel ? this.desconto() : ""}`
    }
}

// declara meus produtos
let p1 = new Produto("Microfone", 600, "Elgir", true);
let p2 = new Produto("HeadSet", 150, "dragon", true);

console.log(p1.toString());
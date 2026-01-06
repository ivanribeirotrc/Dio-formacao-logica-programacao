// Definição da classe Heroi
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idada = idade;
        this.tipo = tipo;
    }

    // Método para realizar o ataque baseado no tipo
    atacar() {
        let ataque;

        // Estrutura de decisão para definir o tipo de ataque
        switch (this.tipo.toLowerCase()) {
            case 'mago':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'um ataque desconhecido';
        }

        // Saída final conforme o requisito
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando instâncias (objetos) da classe Heroi
const mago = new Heroi('Gandalf', 2000, 'mago');
const guerreiro = new Heroi('Aragorn', 87, 'guerreiro');
const monge = new Heroi('Lee Sin', 35, 'monge');
const ninja = new Heroi('Hanzo', 30, 'ninja');

// Chamando o método atacar para cada herói
mago.atacar();      // Saída: O mago atacou usando magia
guerreiro.atacar(); // Saída: O guerreiro atacou usando espada
monge.atacar();     // Saída: O monge atacou usando artes marciais
ninja.atacar();     // Saída: O ninja atacou usando shuriken
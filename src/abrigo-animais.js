class AbrigoAnimais {

  constructor(){
    this.animaisAbrigados = [
        // Nome do bixo, sua espécie, seus brinquedos favoritos, se interessa ordem, se precisa companhia, se compartilha seus brinquedos.
        new Animal("Rex", "Cão", ["RATO","BOLA"], true, false, true),
        new Animal("Mimi", "Gato", ["BOLA", "LASER"], true, false, false),
        new Animal("Fofo", "Gato", ["BOLA", "RATO", "LASER"], true, false, false),
        new Animal("Zero", "Gato", ["RATO", "BOLA"], true, false, false),
        new Animal("Bola", "Cão", ["CAIXA", "NOVELO"], true, false, true),
        new Animal("Bebe", "Cão", ["LASER", "RATO", "BOLA"], true, false, true),
        new Animal("Loco", "Jabuti", ["SKATE", "RATO"], true, true, true),
        new Animal("Um", "Aranha", ["RATO"], true, false, true)
    ];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let pessoa1 = new Pessoa("pessoa 1", brinquedosPessoa1)
    let pessoa2 = new Pessoa("pessoa 2", brinquedosPessoa2)
    let pessoas = [pessoa1, pessoa2]

    let animaisDados = ordemAnimais.split(",")
    // animaisDados.sort()

    let resultado = {}
    let listaTemp = []

    // Itera pela lista de animais que estão tentando ser adotados.
    animaisDados.forEach(nomeDoBixo => {
        let encontrouBixo = false
        
        // Itera na lista de animais presentes no abrigo.
        this.animaisAbrigados.forEach(bixo => {
            // Verifica se encontramos o bichinho tentando ser adotado no abrigo.
            if (nomeDoBixo == bixo.nome) {

                encontrouBixo = true
                listaTemp.push(bixo)

                // Itera na lista de pessoas tentando adotar o bichinho.
                pessoas.forEach(pessoa => {
                    if (pessoa.podeAdotar(bixo)) {
                        console.log("Pessoa " + pessoa.nome + " poderia adotar : " + bixo.nome + "... Será que ele ainda pode ser adotado?")
                        console.log("Bixo já foi adotado? " + bixo.jaFoiAdotado)
                        if (!bixo.jaFoiAdotado) {
                            pessoa.adota(bixo)
                        } else {
                            bixo.voltaParaOAbrigo()
                        }
                    }
                });
            }
        }); 

        if(!encontrouBixo){
            resultado.erro = "Animal inválido"
        }

    });


    if(listaTemp.length != 0){
        resultado.lista = []
        listaTemp.forEach(bixo =>{
            resultado.lista.push(bixo.nome + " - " + bixo.tutor.nome)
        })

        resultado.lista.sort()
    }

    


    console.log(resultado)
    return resultado;

  }

}

class Animal {
    constructor(nome, especie, brinquedosPreferidos, interessaOrdem, precisaCompanhia, compartilhaBrinquedos){
        this.nome = nome
        this.especie = especie
        this.brinquedosPreferidos = brinquedosPreferidos
        this.interessaOrdem = interessaOrdem ? true : false
        this.precisaCompanhia = precisaCompanhia ? true : false
        this.compartilhaBrinquedos = compartilhaBrinquedos ? true : false
        this.tutor = new Pessoa("abrigo", "")
        this.jaFoiAdotado = false
    }  

    comparaBrinquedos(listaDeBrinquedos){
        console.log("Comparando listas de brinquedos... " + listaDeBrinquedos )
        console.log("Ordem interessa? " + this.interessaOrdem)
        if(this.interessaOrdem){

            let brinquedosRestantes = listaDeBrinquedos.slice()

            for (let i = 0; i < this.brinquedosPreferidos.length; i++) {
                console.log("Brinquedos restantes : " + brinquedosRestantes)
                console.log("Verificando brinquedos : " + this.brinquedosPreferidos[i])
                let posicao = brinquedosRestantes.indexOf(this.brinquedosPreferidos[i])

                if (posicao == -1) {
                    console.log("Não pode ser adotado!")
                    return false
                }

                brinquedosRestantes = brinquedosRestantes.slice(posicao + 1)
            }
            console.log("Pessoa pode adotar : " + this.nome)
            return true;
        } else {
            console.log("Brinquedos preferidos : " + this.brinquedosPreferidos)
            console.log("Brinquedo está na lista ? " + this.brinquedosPreferidos.every(brinquedo => listaDeBrinquedos.includes(brinquedo)))
            return this.brinquedosPreferidos.every(brinquedo => listaDeBrinquedos.includes(brinquedo))
        }

    }

    voltaParaOAbrigo() {
        this.tutor.animaisAdotados = this.tutor.animaisAdotados.filter(an => an !== this)
        this.tutor = new Pessoa("abrigo", "")
        console.log("Bixinho : " + this.nome + " voltou para o abrigo...")
        this.jaFoiAdotado = false
    }
}

class Pessoa {
    constructor(nome, listaDeBrinquedos) {
        this.nome = nome
        this.brinquedos = listaDeBrinquedos.split(',')
        this.animaisAdotados = []
    }

    podeAdotar(animal) {
        console.log("Verificando se " + this.nome + " pode adotar " + animal.nome)
        if (this.animaisAdotados.length == 3) {
            console.log("Não pode! Pessoa já adotou 3 animais!")
            return false
        }
        console.log("Precisa de companhia? " + animal.precisaCompanhia)
        console.log("Tutor já adotou quantos animais? " + this.animaisAdotados.length)
        if(animal.precisaCompanhia && this.animaisAdotados.length == 0 ){
            animal.interessaOrdem = true
            console.log("Animal sozinho... Agora ele se interessa na ordem de seus brinquedos.")
        } else if(animal.precisaCompanhia && this.animaisAdotados.length > 0){
            animal.interessaOrdem = false;
            console.log("Animal tem colegas de casa! Deixou de se importar na ordem!")
        }
        let resultadoConflito = this.comparaBrinquedosCompartilhados(animal)
        let resComparaBrinquedos = animal.comparaBrinquedos(this.brinquedos)

        console.log("Resultado de comparaBrinquedosCompartilhados : " + resultadoConflito)
        console.log("Resultado de comparaBrinquedos : " + resComparaBrinquedos)

        return animal.comparaBrinquedos(this.brinquedos) && this.comparaBrinquedosCompartilhados(animal)
    }

    comparaBrinquedosCompartilhados(animal){
        console.log("Animal consegue compartilhar seus brinquedos? " + animal.compartilhaBrinquedos)
        if(this.animaisAdotados.length == 0 || animal.compartilhaBrinquedos){
            console.log("Pessoa pode adotar : " + animal.nome)
            return true
        }

        let conflito = false
        this.animaisAdotados.forEach(animalAdotado => {
            console.log("Verificando conflito de brinquedos entre animais adotados...")
            conflito = animalAdotado.brinquedosPreferidos.some(brinquedo => animal.brinquedosPreferidos.includes(brinquedo))
            console.log("Resultado : " + conflito)
        });

        return !conflito

    }

    adota(animal) {
        this.animaisAdotados.push(animal)
        animal.tutor = this
        animal.jaFoiAdotado = true
        console.log(this.nome + " adotou : " + animal.nome)
    }

}

export { AbrigoAnimais as AbrigoAnimais };

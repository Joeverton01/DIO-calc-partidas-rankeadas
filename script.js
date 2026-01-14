

// console.log(calcNivel(21))





exibeSaldoNivel(85, 30)





// EXIBE SALDO E NIVEL

function exibeSaldoNivel(vitorias, derrotas) {
    saldoVitorias = vitorias - derrotas
    let exibeNivel = calcNivel(vitorias)
    console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${exibeNivel}.`)
}


// CALCULA O NIVEL


function calcNivel(vitorias) {
    let nivel
    if ( vitorias <= 10 ) {
        nivel = "Ferro"
    }
    else if ( vitorias <= 20 ) {
        nivel = "Bronze"
    }
    else if ( vitorias <= 50 ) {
        nivel = "Prata"
    }
    else if ( vitorias <= 80 ) {
        nivel = "Ouro"
    }
    else if ( vitorias <= 90 ) {
        nivel = "Diamante"
    }
    else if ( vitorias <= 100 ) {
        nivel = "Lendário"
    }
    else {
        nivel = "Imortal"
    }
    return nivel
}

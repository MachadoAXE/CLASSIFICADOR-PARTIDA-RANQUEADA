function calcularRank (vitorias, derrotas) {
    const saldoVitorias = vitorias - derrotas;
    
    let nivel = "";


    if (vitorias < 10) {
        nivel = "ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "imortal";
    }   else {
        nivel = "sem rank"; 
    }

    console.log (`O herói tem de saldo ${saldoVitorias} e está no nível ${nivel}.`);
}

calcularRank (70,20);



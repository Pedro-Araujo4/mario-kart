const player1 = {
    Name: "Mario",
    Speed: 4,
    Maneuverability: 3,
    Power: 3,
    Points: 0
};

const player2 = {
    Name: "Luigi",
    Speed: 3,
    Maneuverability: 4,
    Power: 4,
    Points: 0
};

async function rollDice() {
   return Math.floor(Math.random() * 6) + 1;
};

async function getRandomBlock() {
    let random = Math.random();
    let result;

    switch (true) {
        case random < 0.33:
            result = "Reta";
            break;
        case random < 0.66:
            result = "Curva";
            break;
        default:
            result = "Confronto";
            break;
    };

    return result;
}

async function logRollResult(characterName, block, diceResult, atribute) {
    
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${atribute} = ${diceResult + atribute}`);

};

async function getTurbo() {
    const randomNumber = Math.floor(Math.random() * 10) + 1
    if(randomNumber > 7 && randomNumber > 0) {
        return true;
    } else if (randomNumber <= 5 && randomNumber > 0) {
        return false;
    }
}

async function shellOrBomb() {
    const randomNumber = await getTurbo();
    return randomNumber === true ? "Shell" : "Bomb";
}

async function weaponsConfronto(character1, character2) {
    const weaponFirstPlayer = await shellOrBomb();
    const weaponSecondPlayer = await shellOrBomb();
    
    if (weaponFirstPlayer === "Shell") {
        if (character2.Points !== 0) {
            character2.Points--;
            console.log(`Um casco de tartaruga acertou o carro de ${character2.Name}, ${character2.Name} perdeu 1 ponto`);
        } else {
            console.log(`Um casco de tartaruga acertou o carro de ${character2.Name}, mas não teve muito efeito`)
        }
    } else if (weaponFirstPlayer === "Bomb") {
        if (character2.Points !== 0) {
            character2.Points--;
            console.log(`Uma Bomba acertou o carro de ${character2.Name}, ${character2.Name} perdeu 2 pontos`)
        } else {
            console.log(`Uma Bomba acertou o carro de ${character2.Name}, mas não teve muito efeito`)
        }
    }
    if (weaponSecondPlayer === "Shell") {
        if (character1.Points !== 0) {
            character1.Points--;
            console.log(`Um casco de tartaruga acertou o carro de ${character1.Name}, ${character1.Name} perdeu 1 ponto`)
        } else {
            console.log(`Um casco de tartaruga acertou o carro de ${character1.Name}, mas não teve muito efeito`)
        }
    } else if (weaponSecondPlayer === "Bomb") {
         if (character1.Points !== 0) {
            character1.Points--;
            console.log(`Uma Bomba acertou o carro de ${character1.Name}, ${character1.Name} perdeu 2 pontos`)
        } else {
           console.log(`Uma Bomba acertou o carro de ${character1.Name}, mas não teve muito efeito`) 
        }
    }
};

async function verifyConfronto(powerResult1, powerResult2, character1, character2) {
    const turboFirstPlayer = await getTurbo();
    const turboSecondPlayer = await getTurbo();

    await weaponsConfronto(character1, character2);

    if (powerResult1 > powerResult2) {
        if (turboFirstPlayer) {
            console.log(`${character1.Name} venceu o confronto e ganhou um turbo! (+1 ponto), ${character2.Name} perdeu 1 ponto 🐢`)
            character1.Points++;
            character2.Points !== 0 ? character2.Points-- : character2.Points = 0;
        } else {
            console.log(`${character1.Name} venceu o confronto! ${character2.Name} perdeu 1 ponto 🐢`)
            character2.Points !== 0 ? character2.Points-- : character2.Points = 0;
        }

    }

    else if (powerResult2 > powerResult1) {
        if (turboSecondPlayer) {
            console.log(`${character2.Name} venceu o confronto e ganhou um turbo! (+1 ponto), ${character1.Name} perdeu 1 ponto 🐢`)
            character2.Points++;
            character1.Points !== 0 ? character1.Points-- : character1.Points = 0;
        } else {
            console.log(`${character2.Name} venceu o confronto! ${character1.Name} perdeu 1 ponto 🐢`)
            character1.Points !== 0 ? character1.Points-- : character1.Points = 0;
        }
    }

    else {
        console.log("Confronto empatado! Nenhum ponto foi perdido");
        return;
    }
    
};

async function playRaceEngine(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`)

        // sortear bloco
        let block = await getRandomBlock();
        console.log(`Bloco: ${block}`)
        
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        //teste de habilidade
        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        if (block === "Reta") {
            totalTestSkill1 = diceResult1 + character1.Speed;
            totalTestSkill2 = diceResult2 + character2.Speed;

            await logRollResult(character1.Name, "Reta", diceResult1, character1.Speed);
            await logRollResult(character2.Name, "Reta", diceResult2, character2.Speed);
        };

        if (block === "Curva") {
            totalTestSkill1 = diceResult1 + character1.Maneuverability;
            totalTestSkill2 = diceResult2 + character2.Maneuverability;

            await logRollResult(character1.Name, "Curva", diceResult1, character1.Maneuverability);
            await logRollResult(character2.Name, "Curva", diceResult2, character2.Maneuverability);
        };

        if (block === "Confronto") {
            let powerResult1 = diceResult1 + character1.Power;
            let powerResult2 = diceResult2 + character2.Power;

            console.log(`${character1.Name} confrontou com ${character2.Name}! 🥊`)

            await logRollResult(character1.Name, "Confronto", diceResult1, character1.Power);
            await logRollResult(character2.Name, "Confronto", diceResult2, character2.Power);
            
            await verifyConfronto(powerResult1, powerResult2, character1, character2);
        };

        if (totalTestSkill1 > totalTestSkill2) {
            console.log(`${character1.Name} marcou um ponto`);
            character1.Points++;
        } else if (totalTestSkill1 < totalTestSkill2) {
            console.log(`${character2.Name} marcou um ponto`);
            character2.Points++;
        };

        console.log("---------------------------------------------------");
    };
};

async function declareWining(character1, character2) {
    console.log("Resultado final:");
    console.log(`${character1.Name}: ${character1.Points} ponto(s)`);
    console.log(`${character2.Name}: ${character2.Points} ponto(s)`);

    if (character1.Points > character2.Points) 
        console.log(`\n${character1.Name} venceu a corrida! Parabéns! 🏆`);
    else if (character1.Points < character2.Points) 
        console.log(`\n${character2.Name} venceu a corrida! Parabéns! 🏆`);
    else 
        console.log(`\nA corrida terminou em empate`);
    
};

(async function main() {
    console.log(
        `🏁 Corrida entre ${player1.Name} e ${player2.Name} começando... \n`
    );
    
    await playRaceEngine(player1, player2);
    await declareWining(player1, player2);
})();



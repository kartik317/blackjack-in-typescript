import promptSync from 'prompt-sync';
const prompt = promptSync();

const cards: (number | string)[] = [
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    "jack",
    "king",
    "queen",
    "ace",
];

const playerCards = [shuffleArray(cards)[getRandom(0, cards.length - 1)], shuffleArray(cards)[getRandom(0, cards.length - 1)]];
const dealerCards = [shuffleArray(cards)[getRandom(0, cards.length - 1)], shuffleArray(cards)[getRandom(0, cards.length - 1)]];

let bankroll = getBankroll();
let bet = getBet();

function getBankroll(): number | undefined {
    const maximum: number = 100;
    const minimum: number = 10;
    let bankroll: number | undefined = undefined;

    while (true) {
        const input = prompt(`Enter amount between $${minimum} to $${maximum}: `);
        bankroll = input ? Number(input) : NaN;

        if (isNaN(bankroll)) {
            console.log("Please enter a valid number!");
        } else if (bankroll < minimum || bankroll > maximum) {
            console.log(`Please enter amount between $${minimum} to $${maximum}`);
        } else {
            break; // valid bankroll found
        }
    }

    return bankroll;
}

function getBet() {
    const maximum: number = bankroll!;
    const minimum: number = 1;
    let bet: number | undefined = undefined;

    while (true) {
        const input = prompt(`Enter bet between $${minimum} to $${maximum}: `);
        bet = input ? Number(input) : NaN;

        if (isNaN(bet)) {
            console.log("Please enter a valid number!");
        } else if (bet < minimum || bet > maximum) {
            console.log(`Please enter amount between $${minimum} to $${maximum}`);
        } else {
            break; // valid bet found
        }
    }

    return bet;
}

function shuffleArray(array: (number | string)[]) {
    for (let i = array.length - 1; i > 0; i--) {
        // Generate a random index from 0 to i
        const j = Math.floor(Math.random() * (i + 1));
        // Swap elements at indices i and j
        [array[i], array[j]] = [array[j]!, array[i]!];
    }
    return array;
}

function getRandom(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getTotalOfCards(cards: (number | string | undefined)[]): number {
    let TotalValueOfCards: number = 0;
    for (const card of cards) {
        if (typeof card === "string") {
            if (card === "ace") {
                TotalValueOfCards += (TotalValueOfCards <= 10) ? 11 : 1;
            } else {
                TotalValueOfCards += 10;
            }
        } else {
            TotalValueOfCards += card!
        }
    }
    return TotalValueOfCards;
}

function hitOrStand(): string {
    let choice: string | undefined = undefined;
    const choices: string[] = ["hit", "stand"]
    while (true) {
        const input = prompt("Hit or Stand: ");
        choice = input ? input : undefined;
        choice = choice?.toLocaleLowerCase().trim();
        if (typeof choice === "undefined") {
            console.log("Please enter a valid choice hit or stand!");
        } else if (!(choices.includes(choice))) {
            console.log("Please just enter hit or stand!");
        } else {
            break;
        }
    }

    return choice;
}

function handleHit(turn: string): number {
    const newCard = shuffleArray(cards)[getRandom(0, cards.length - 1)];

    if (turn === "player") {
        playerCards.push(newCard);
        const totalOfCards: number = getTotalOfCards(playerCards);
        return totalOfCards;
    } else {
        dealerCards.push(newCard);
        const totalOfCards: number = getTotalOfCards(dealerCards);
        return totalOfCards;
    }

}

function checkBlackjack(playersCardsValue: number, dealersCardsValue: number): boolean {
    if (playersCardsValue === 21 && dealersCardsValue === 21) {
        console.log("It's a tie both you and dealer got blackjack!");
        console.log(`Your bankroll: ${bankroll}`);
        return true
    } else if (playersCardsValue === 21) {
        console.log("You Won by blackjack 🎉!");
        console.log(`dealer's cards: [${dealerCards}]`);
        bankroll! += (bet * 1.5);
        console.log(`Your bankroll: ${bankroll}`);
        return true
    } else if (dealersCardsValue === 21) {
        console.log("Dealer wins by blackjack :(!");
        console.log(`dealer's cards: [${dealerCards}]`);
        bankroll! -= (bet * 1.5);
        console.log(`Your bankroll: ${bankroll}`);
        return true
    } else {
        return false;
    }
}

function checkWin(playersValueOfCards: number, dealersValueOfCards: number): void {
    if (playersValueOfCards === dealersValueOfCards) {
        console.log("Tie!");
    } else if (playersValueOfCards > dealersValueOfCards) {
        console.log("You win!");
        bankroll! += bet;
    } else {
        console.log("dealer wins!");
        bankroll! -= bet;
    }
}

function main(): void {
    let playersTotalOfCards = getTotalOfCards(playerCards);
    let dealersTotalOfCards = getTotalOfCards(dealerCards);
    console.log("---------------------------------\n");
    console.log(`Your cards: [${playerCards}]`);
    console.log(`Total of your cards: ${playersTotalOfCards}\n`);
    console.log(`Dealer's cards: [${dealerCards[0]},[hidden]]`);
    console.log("---------------------------------\n");

    if (checkBlackjack(playersTotalOfCards, dealersTotalOfCards)) {
        return // game over
    }

    let choice: string | undefined = undefined

    while (playersTotalOfCards <= 21) {
        console.log(`Your bankroll: ${bankroll}`);
        if (playersTotalOfCards === 21) {
            console.log(`Your cards: [${playerCards}]`);
            console.log(`Total of your cards: ${playersTotalOfCards}`);
            console.log("You Won!");
            bankroll! += bet;
            console.log(`Your bankroll: ${bankroll}`);
            break;
        }
        if (dealersTotalOfCards === 21) {
            console.log(`dealer's cards: ${dealerCards}`);
            console.log(`Total of dealer's cards: ${dealersTotalOfCards}`);
            console.log("Dealer wins");
            bankroll! -= bet;
            console.log(`Your bankroll: ${bankroll}`);
            break;
        }

        choice = hitOrStand();

        if (choice === "stand") {
            if (dealersTotalOfCards < 17) {
                console.log("---------------------------------\n");
                console.log(`dealer's cards: [${dealerCards}]`);
                console.log(`Total of dealer's cards: ${dealersTotalOfCards}`);
                dealersTotalOfCards = handleHit("dealer");
                if (dealersTotalOfCards > 21) {
                    console.log("---------------------------------\n");
                    console.log("Dealer: hit");
                    console.log(`dealer's cards: [${dealerCards}]`);
                    console.log(`Total of dealer's cards: ${dealersTotalOfCards}`);
                    console.log("---------------------------------\n");
                    console.log("dealer bust");
                    console.log("you won!");
                    bankroll! += bet;
                    console.log(`Your bankroll: ${bankroll}`)
                    break;
                } else {
                    console.log("---------------------------------\n");
                    console.log("Dealer: hit");
                    console.log(`dealer's cards: [${dealerCards}]`);
                    console.log(`Total of dealer's cards: ${dealersTotalOfCards}`);
                    console.log("---------------------------------\n");
                    continue;
                }
            }
            else {
                console.log("---------------------------------\n");
                console.log("dealer: stand");
                console.log(`dealer's cards: [${dealerCards}]`);
                console.log(`Total of dealer's cards: ${dealersTotalOfCards}`);
                console.log("---------------------------------\n");
                checkWin(playersTotalOfCards, dealersTotalOfCards);
                console.log(`Your bankroll: ${bankroll}`);
                break;

            }

        } else {
            playersTotalOfCards = handleHit("player");
            if (playersTotalOfCards > 21) {
                console.log(`Your cards: [${playerCards}]`);
                console.log(`Total of your cards: ${playersTotalOfCards}`);
                console.log("---------------------------------\n");
                console.log("you bust");
                console.log("dealer wins!");
                bankroll! -= bet;
                console.log(`Your bankroll: ${bankroll}`)
                break;
            }
            else {
                console.log("---------------------------------\n");
                console.log(`Your cards: [${playerCards}]`);
                console.log(`Total of your cards: ${playersTotalOfCards}`);
                console.log("---------------------------------\n");
                continue;
            }
        }

    }
}

main();
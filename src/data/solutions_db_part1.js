
module.exports = {
    2: {
        hint: "Think about the total number of handshakes in a graph where every node is connected to every other node (a complete graph).",
        answer: "45",
        explanation: "For n people, the number of handshakes is n*(n-1)/2. Here n=10, so 10*9/2 = 45."
    },
    3: {
        hint: "Calculate the expected value of the car given that your bid is successful. Remember, you only win if Bid > Value.",
        answer: "0",
        explanation: "Let B be your bid. You win if V < B. If you win, expected value of car is B/2. You sell for 1.5 * (B/2) = 0.75B. You pay B. Net profit = 0.75B - B = -0.25B. Since profit is negative for any B > 0, the optimal bid is 0."
    },
    4: {
        hint: "Expectation is linear. What is the expected value of a single coin?",
        answer: "2",
        explanation: "E[Total] = E[Coin1] + ... + E[Coin4]. E[Coin] = 0.5 * 1 + 0.5 * 0 = 0.5. Total EV = 4 * 0.5 = $2."
    },
    5: {
        hint: "Calculate expected value of one roll. If first roll is higher than EV of second roll, keep it.",
        answer: "Stop if >= 4",
        explanation: "EV of one die is 3.5. If you roll > 3.5 (i.e., 4, 5, 6), you should keep it. If you roll 1, 2, 3, you should reroll. EV with strategy = (1/2)*(5) + (1/2)*(3.5) = 2.5 + 1.75 = 4.25."
    },
    6: {
        hint: "It's a simple subtraction.",
        answer: "1,997,978",
        explanation: "2,000,000 - 2,022 = 1,997,978."
    }
};

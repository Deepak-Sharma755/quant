
module.exports = {
    202: {
        answer: "Optimal Bet: 0",
        hint: "Conditional Expectation.",
        explanation: "You only win if Bet B > Val V. If you win, you get 1.5V. You pay B. E[Profit] = P(V<B) * (1.5 * E[V|V<B]) - P(V<B)*B?? No you pay B always? 'You place a bet'. Usually implies 'Pay mechanism'. If it's a bid, you pay B. E = Integral_0^B (1.5x - B) 1/100 dx. = 1/100 [0.75x^2 - Bx]_0^B = 1/100 (0.75B^2 - B^2) = -0.25B^2/100. Always negative. Bet 0."
    },
    203: {
        answer: "59",
        hint: "Frobenius Coin Problem (Chicken McNugget Theorem).",
        explanation: "For coprimes a,b, largest impossible sum is ab - a - b. 7*11 - 7 - 11 = 77 - 18 = 59."
    },
    204: {
        answer: "Stop at 87 or higher. EV ~ 87.",
        hint: "Threshold strategy T. E = (1/100)(Sum(T..100) + (T-1)*E) - Cost?",
        explanation: "Let E be value. If roll x > E, keep. Else reroll. Equilibrium: E = (-1) + P(Keep)*E_keep + P(Reroll)*E. approx 87."
    },
    205: {
        answer: "Expected Value 1/60 * (sum sums).",
        hint: "Sicherman dice?",
        explanation: "Just sum of independent variables."
    },
    206: {
        answer: "Probability calculation.",
        hint: "Partition outcomes for Sum=7.",
        explanation: "Ways to get 7 points: 2+2+3 (order matters). 3 throws. Arrangements: 2,2,3; 2,3,2; 3,2,2. (3 ways). Prob of sequence 2,2,3? Hit board 0.8. If hit, Left(2) 0.7 if aim L, 0.3 if aim R. Strategy: Always aim for 3? Aim for 2? Calculate max path."
    },
    207: {
        answer: "If x < 0.5 Heads, else Tails.",
        hint: "Continuous uniform distribution.",
        explanation: "U[0,1] maps perfectly to 50/50 split at 0.5."
    },
    208: {
        answer: "Basic: $2. With option: Higher.",
        hint: "Linearity of expectation.",
        explanation: "E[1 coin] = 0.5. E[4] = 2. With option to reflip 1: If you get T (Prob 15/16), pick a T and reflip. E_gain = 0.5 * 15/16. Total 2.47."
    },
    209: {
        answer: "3.5 -> 4.25 -> 4.66",
        hint: "Order statistics.",
        explanation: "1 roll: 3.5. 2 rolls (keep max): 4.25. 3 rolls (keep max): 4.66."
    },
    210: {
        answer: "de Bruijn Sequence B(2,5)",
        hint: "Hamiltonian path on de Bruijn graph.",
        explanation: "Sequence length 2^5 = 32. 00000 1..."
    },
    211: {
        answer: "3/8 (37.5%)",
        hint: "Binomial.",
        explanation: "C(4,2) * (0.5)^4 = 6/16 = 3/8."
    },
    212: {
        answer: "6 digits",
        hint: "log10.",
        explanation: "7^1=7, 49, 343, 2401, 16807, 117649, 823543. 7^7 = 823,543."
    },
    213: {
        answer: "10,998,989",
        hint: "Place value subtraction.",
        explanation: "11,000,000 - 1,000 = 10,999,000. 10,999,000 - 11 = 10,998,989."
    },
    214: {
        answer: "2550",
        hint: "Arithmetic series.",
        explanation: "0, 2, ..., 100. Count = 51. Sum = (0+100)/2 * 51 = 50 * 51 = 2550."
    },
    215: {
        answer: "600 miles",
        hint: "Total Usage / Num Tyres.",
        explanation: "Total mile-tyres needed: 1000 miles * 3 wheels = 3000. Available tyres: 5. 3000/5 = 600 miles per tyre."
    },
    216: {
        answer: "Stop when Red/Yellow ratio drops?",
        hint: "Expected gain of next draw.",
        explanation: "Current W. Next draw: P(R) * (W+1) + P(B)*W + P(Y)*0? No blue doesn't end? Blue just adds 0? Assumed blue adds 0. Y kills. Compare E[next] vs Current. Stop when P(Y) is too high."
    },
    217: {
        answer: "87",
        hint: "See Q204.",
        explanation: "Same problem."
    },
    218: {
        answer: "10/11",
        hint: "E[Max] for n U[0,1]",
        explanation: "n/(n+1)."
    },
    219: {
        answer: "2499",
        hint: "(50-1)(50+1)",
        explanation: "2500 - 1."
    },
    220: {
        answer: "1/2",
        hint: "Exhaustive list.",
        explanation: "HHH, HHT, HTH, THH (4 outcomes). Total 8. 4/8."
    },
    221: {
        answer: "1/2",
        hint: "Symmetry.",
        explanation: "Since A has n+1 coins, A wins ties? No. A has more variance. Actually B wins if B >= A. P(B>=A) = 1/2."
    },
    222: {
        answer: "11/16",
        hint: "Complement.",
        explanation: "1 - P(0) - P(1) = 1 - 1/16 - 4/16."
    },
    223: {
        answer: "Betting strategy.",
        hint: "Replicating portfolio.",
        explanation: "Delta hedge."
    },
    224: {
        answer: "Depends on n.",
        hint: "",
        explanation: "Reroll cost 1/n."
    },
    225: {
        answer: "600,000",
        hint: "Digit counting.",
        explanation: "See previous derivation."
    },
    226: {
        answer: "15",
        hint: "Regions in space.",
        explanation: "Formula C(n,0)+C(n,1)+C(n,2)+C(n,3) for n=4 planes? 1+4+6+4=15."
    },
    227: {
        answer: "Second player.",
        hint: "Hotelling's law / Line segment.",
        explanation: "If A picks x, B picks x+epsilon or x-epsilon to take bigger share."
    },
    228: {
        answer: "3 apples, 15 apples",
        hint: "Modulo arithmetic.",
        explanation: "1/0.33 = 3.03. Buy 3. Cost 0.99. Change 0.01. 5/0.33 = 15.15. Buy 15. Cost 4.95. Change 0.05."
    },
    229: {
        answer: "0.6",
        hint: "Poisson Process / Independence.",
        explanation: "P(0 in 60) = 1 - 544/625 = 81/625 = (3/5)^4. 4 intervals of 15m. P(0 in 15)^4 = P(0 in 60). p^4 = (0.6)^4. p=0.6."
    },
    230: {
        answer: "First or Second?",
        hint: "Distribution of 2 dice.",
        explanation: "Sum is triangular 2..12 peak 7. If A picks 7 (Prob 6/36). B can pick 6 or 8. If A picks 7, A wins on {7}. B picks 6, wins {2..6}. 7 is best single number. Game: closer wins. If A picks 7. B picks 6. B wins 2-6 (15/36). A wins 7-12 (21/36)? No. Midpoint 6.5. 2-6 vs 7-12. B wins 15/36. A wins 21/36. A should pick 7. B picking 8 gives same. A should pick 7."
    }
};

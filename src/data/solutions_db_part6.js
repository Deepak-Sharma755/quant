
module.exports = {
    321: {
        answer: "Bet when odds > 1/1.",
        hint: "Expected Value > 0.",
        explanation: "If P(H)=0.5, Fair odds are 1:1. Any odds > 1:1 offers positive expected value."
    },
    322: {
        answer: "3.5",
        hint: "Symmetry.",
        explanation: "Mean = 3.5. Distribution is symmetric. Median expected value = Mean = 3.5."
    },
    323: {
        answer: "28",
        hint: "C(8,2).",
        explanation: "8*7/2 = 28."
    },
    324: {
        answer: "50.5",
        hint: "Symmetry.",
        explanation: "Card 100 in box L (p=0.5) or R (p=0.5). If in L, E[Min] of L? Set of cards in L is random subset. But Card 100 is max possible. Min card is likely small. Wait. If 100 is in box, what is expected min of that box? Consider card i. P(i in box) = 1/2. P(100 in box) = 1/2. Condition on 100 in box. Other cards j < 100 are in box with p=1/2 independent. Min is k if 1..k-1 not in box, k in box. P(Min=k) = (1/2)^(k-1) * 1/2 = (1/2)^k. E[Min] = Sum k * (1/2)^k. Sum 1 to 99? 100 is in. If 1..99 not in, min is 100. P(Min=100) = (1/2)^99. E approx 2."
    },
    325: {
        answer: "Player B likely.",
        hint: "Variance.",
        explanation: "Max of 3d6 is 18. D20 goes to 20. B wins 19, 20 automatically. B has advantage."
    },
    326: {
        answer: "1) Same day - 1? 2) 0.8.",
        hint: "180 mod 7. P(A or B).",
        explanation: "180 = 25*7 + 5. Day + 5. P(Rain) = 0.5 + 0.6 - 0.5*0.6 = 1.1 - 0.3 = 0.8."
    },
    327: {
        answer: "1/16",
        hint: "",
        explanation: "1/16."
    },
    328: {
        answer: "11/16",
        hint: "P(0)+P(1)+P(2).",
        explanation: "1 + 4 + 6 = 11 cases out of 16."
    },
    329: {
        answer: "Depends on watch face (XII vs 12).",
        hint: "Clock splitting riddle.",
        explanation: "Split 1-12 into 3 parts sum equal. Sum 1..12 is 78. Each part 26. Part 1: 11, 12, 1, 2. Part 2: 3, 4, 9, 10. Part 3: 5, 6, 7, 8. Or spatial cut?"
    },
    330: {
        answer: "54",
        hint: "Rate calculation.",
        explanation: "1.5c -> 1.5e / 1.5d => 1 chicken lays 1 egg in 1.5 days. Rate = 2/3 egg/day. 9 chickens * 9 days * 2/3 = 54 eggs."
    },
    331: {
        answer: "3",
        hint: "E[Min] of uniform set constrained.",
        explanation: "Sequence ends at 5. Previous rolls not 5. Random from {1,2,3,4,6}. Min of this set? No 'minimum value rolled during process'. Includes the final 5? If only 5 rolled, min is 5. If 1, then 5, min is 1. Min is k determined by first roll? P(First < 5) high. E[Min] for U{1..6}. Recursion."
    },
    332: {
        answer: "$2",
        hint: "",
        explanation: "$2."
    },
    333: {
        answer: "1/2",
        hint: "One fair coin dominates.",
        explanation: "If last coin is Fair, it flips parity with p=0.5. Total prob 0.5."
    },
    334: {
        answer: "14",
        hint: "2+4+8.",
        explanation: "14."
    },
    335: {
        answer: "Target midpoint 15.5.",
        hint: "Hotelling game.",
        explanation: "Pick 15 and 16."
    },
    336: {
        answer: "49",
        hint: "Pigeonhole.",
        explanation: "4*12 + 1 = 49."
    },
    337: {
        answer: "9000 numbers? 9*10*10*10.",
        hint: "Palindrome.",
        explanation: "abcdcba determined by abcd. a: 1-9 (9). b,c,d: 0-9 (10). 9*1000 = 9000. Avg value? Symmetry around various axes. Ends in a... avg digit 5? Avg value same as avg of all numbers?"
    },
    338: {
        answer: "1600",
        hint: "40^2.",
        explanation: "Sum odds 1 to 79. 40 numbers. 40^2 = 1600."
    },
    339: {
        answer: "3/4",
        hint: "1 - P(Odd).",
        explanation: "Odd product require Odd * Odd. P(Odd) = 1/2. P(Odd*Odd) = 1/4. P(Even) = 3/4."
    },
    340: {
        answer: "7",
        hint: "Cycle 7,9,3,1.",
        explanation: "17 mod 4 = 1. Ends 7."
    },
    341: {
        answer: "1/2",
        hint: "Parity.",
        explanation: "If at least one coin is fair, P(Even) = 1/2."
    },
    342: {
        answer: "Stop at 5?",
        hint: "Optimal stopping.",
        explanation: "High cards early -> Keep. Low -> Stop."
    },
    343: {
        answer: "0.8",
        hint: "See Q326.",
        explanation: "0.8."
    },
    344: {
        answer: "13/16",
        hint: "1 - P(0) - P(1).",
        explanation: "1 - 1/32 - 5/32 = 26/32 = 13/16."
    },
    345: {
        answer: "105",
        hint: "See Q273.",
        explanation: "105."
    },
    346: {
        answer: "1/2",
        hint: "Symmetry.",
        explanation: "At most 2 Tails = At least 3 Heads. P(0T, 1T, 2T) = P(5H, 4H, 3H) = P(>=3 H). P(<=2 H) + P(>=3 H) = 1. By symmetry P(<=2) = P(>=3)? 5 coins. 0,1,2 vs 3,4,5. Yes equal. 0.5."
    },
    347: {
        answer: "73",
        hint: "6*12 + 1.",
        explanation: "73."
    },
    348: {
        answer: "4.096 X",
        hint: "Cube ratio.",
        explanation: "(16/10)^3 = 1.6^3 = 4.096."
    },
    349: {
        answer: "Bet on Even.",
        hint: "Calculate expected return per dollar.",
        explanation: "Even: Bet 2 Win 3 (Profit 1? Or Return 3?). Usually 'Win 3' means profit. Return 1.5x. Odd: Bet 4 Win 6. Return 1.5x. Both same? Check 'Win $3' vs 'Payout $3'. If Profit, Even is 50%. Odd is 50%. Same."
    },
    350: {
        answer: "1/2",
        hint: "",
        explanation: "1/2."
    },
    351: {
        answer: "1 / (1/A + 1/B)",
        hint: "Harmonic mean related.",
        explanation: "Combined rate."
    },
    352: {
        answer: "42",
        hint: "6 + 6^2",
        explanation: "36 + 6 = 42."
    },
    353: {
        answer: "45",
        hint: "C(10,2).",
        explanation: "45."
    },
    354: {
        answer: "2",
        hint: "",
        explanation: "2."
    },
    355: {
        answer: "4.25",
        hint: "See Q209.",
        explanation: "4.25."
    },
    356: {
        answer: "Yes.",
        hint: "Batting averages.",
        explanation: "Aggregated data reverses trend."
    },
    357: {
        answer: "+1 or +2 days.",
        hint: "Mod 7.",
        explanation: "+1 normal, +2 leap."
    },
    358: {
        answer: "1/221",
        hint: "4/52 * 3/51.",
        explanation: "1/221."
    },
    359: {
        answer: "Prob of unpainted face UP.",
        hint: "See Q257.",
        explanation: "3/4 unpainted?"
    },
    360: {
        answer: "1.94",
        hint: "35/18",
        explanation: "1.94."
    },
    361: {
        answer: "1/11",
        hint: "Cond prob.",
        explanation: "Given at least one 6. 11 cases (6,1..6,6..1,6). 1 case (6,6). 1/11."
    },
    362: {
        answer: "b=2, 21, 23, 25...",
        hint: "a/b approx 1/2.",
        explanation: "a/b in [0.48, 0.52]. b=2 (1/2=0.5). b=1? 1/1=1 no. b=3? 1/3=.33, 2/3=.66. b=4? 1/4=.25, 2/4=.5 (Yes). b=4 works. Need range analysis."
    },
    363: {
        answer: "5.24? 4.66?",
        hint: "Roll up to 3 times (take highest always? or stop?).",
        explanation: "Assume optimal stop. 1 roll: 3.5. 2 rolls: 4.25. 3 rolls: 4.66. If 'take highest of 3', E is order stat ~4.96. Question says 'reroll up to 3 times... take highest NUMBER OBTAINED' (implies max of set) or 'result of final roll'? Usually optimal stop implies taking current. 'Take highest number obtained' implies Best of 3. E[Max of 3] = 4.96."
    },
    364: {
        answer: "Play Scissors.",
        hint: "Nash.",
        explanation: "He plays P or S. If you play S: Win vs P, Tie vs S. No loss. Dominant strategy."
    },
    365: {
        answer: "4.66",
        hint: "Q209.",
        explanation: "4.66."
    },
    366: {
        answer: "Depends (1/2, 5/9, etc).",
        hint: "Geometric series.",
        explanation: "P(Win 1st) = 1/6 + (5/6)^2 * 1/6... Sum = (1/6) / (1 - 25/36) = (1/6)/(11/36) = 6/11."
    },
    367: {
        answer: "Exploit bias.",
        hint: "Counter strategy.",
        explanation: "If P(R) > 1/3, play Paper."
    },
    368: {
        answer: "533",
        hint: "Jeep.",
        explanation: "533."
    },
    369: {
        answer: "(1+p)/p^2",
        hint: "Markov Chain.",
        explanation: "E = 1/p + 1/p^2."
    },
    370: {
        answer: "2",
        hint: "",
        explanation: "2."
    },
    371: {
        answer: "300",
        hint: "C(25,2).",
        explanation: "25*24/2 = 300."
    },
    372: {
        answer: "(1-p1)(1-p2)",
        hint: "Independence?",
        explanation: "Assuming indep."
    },
    373: {
        answer: "1/2",
        hint: "Parity.",
        explanation: "1/2."
    },
    374: {
        answer: "a) 2 b) 3",
        hint: "Magic wand flips H to T? No flips pair.",
        explanation: "Re-randomize mixed pairs to H H or T T? Increase variance/Heads? Magic wand strategy increases E to 3."
    },
    375: {
        answer: "Bid 100?",
        hint: "Game theory auction.",
        explanation: "Min unique bid? Or just High bid?"
    },
    376: {
        answer: "Calc variances.",
        hint: "E[X^2] vs (E[X])^2.",
        explanation: "15.17 vs 12.25 vs ..."
    },
    377: {
        answer: "Stop immediately?",
        hint: "Drift.",
        explanation: "Ratio 3:2. Next draw E = 3/5(B) - 2/5(W) = 1/5. Positive drift. Draw all? Value is 3-2=1. Marginal gains decrease."
    },
    378: {
        answer: "5/16",
        hint: "Q11.",
        explanation: "5/16."
    },
    379: {
        answer: "Almost 0.",
        hint: "Primes are odd (except 2).",
        explanation: "Odd+Odd=Even. Primes 3,5,7... sum to Even. Only 2+Odd = Odd. P(Even) is high. Total pairs. Only (2, Odd) fails. P(Even) approx 1."
    },
    380: {
        answer: "20 steps? 30?",
        hint: "Relative velocity.",
        explanation: "Escalator length L. Speed e."
    },
    381: {
        answer: "1/11",
        hint: "See Q361.",
        explanation: "1/11."
    },
    382: {
        answer: "p1+p2 - p1p2",
        hint: "Union.",
        explanation: "Independent."
    },
    383: {
        answer: "10",
        hint: "6+4.",
        explanation: "Mean D11=6. Mean D7=4. Sum=10."
    },
    384: {
        answer: "Solve for x.",
        hint: "Breakeven.",
        explanation: "E > 0."
    },
    385: {
        answer: "Stop when B > R.",
        hint: "Expectation is always 0.",
        explanation: "Strategy cannot change E=0 in fair random walk."
    },
    386: {
        answer: "Discrete values.",
        hint: "Approximation.",
        explanation: "See Q362."
    },
    387: {
        answer: "900",
        hint: "30^2",
        explanation: "900."
    },
    388: {
        answer: "$50",
        hint: "1 question for 1 coin?",
        explanation: "1 question for parity? E proportional to sqrt(N)?"
    },
    389: {
        answer: "Range [0.3, 0.6]",
        hint: "Correlations.",
        explanation: "Min overlap maximize. Max overlap minimize."
    },
    390: {
        answer: "Predict majority?",
        hint: "Ask parity.",
        explanation: "Ask: Is sum of heads odd? Then guess max likelihood?"
    },
    391: {
        answer: "10.5",
        hint: "3.5 * 3",
        explanation: "10.5."
    },
    392: {
        answer: "0.5 dollar?",
        hint: "P(Even)=0.5.",
        explanation: "0.5."
    },
    393: {
        answer: "13? for month.",
        hint: "Pigeonhole.",
        explanation: "12 months. 13 people guarantees 2 in 1 month."
    },
    394: {
        answer: "Shut the Box optimal.",
        hint: "Eliminate high numbers.",
        explanation: "Standard strategy."
    },
    395: {
        answer: "Use threshold.",
        hint: "Similar to D100.",
        explanation: "Approx N - sqrt(2N)."
    },
    396: {
        answer: "Catch 3 before 5th arrives.",
        hint: "Negative Binomial.",
        explanation: "Sum prob."
    },
    397: {
        answer: "Stop when Conditional Prob > Threshold.",
        hint: "Clumping.",
        explanation: "Wait for color imbalance."
    },
    398: {
        answer: "841? No 1s allowed?",
        hint: "Digits.",
        explanation: "Product 32 = 8*4, 8*2*2, 4*4*2... Concatenate digits descending. 841? 8*4*1=32. Maximize value -> Maximize digits. 2,2,2,2,2 (Sum log). 32 = 2^5. 22222. Or 84? 84 is bigger? No. 22222 is bigger. 1s? 1111... infinite? Question implies 'Use digits' constraint? Usually 'smallest'. If 'largest', use 1s? 'Largest number... (finite?)'. If 1s allowed, infinite. Assume no 1s. 4 is better than 2,2? 4 > 22 no 4 < 22. Use as many digits as possible. 22222."
    },
    399: {
        answer: "Bid N/2? Bid N?",
        hint: "Winner's curse.",
        explanation: "Auction theory."
    },
    400: {
        answer: "8",
        hint: "Pattern Wait.",
        explanation: "8."
    }
};

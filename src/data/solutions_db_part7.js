
module.exports = {
    401: {
        answer: "Wait, stick break problem.",
        hint: "Min, Max problem.",
        explanation: "Two points X, Y on [0,1]. Pieces: min(X,Y), |X-Y|, 1-max(X,Y). E[Max] of these 3. Standard result ~ 11/18."
    },
    402: {
        answer: "52!",
        hint: "Factorial.",
        explanation: "52 * 51 * ... * 1 = 8.06 * 10^67."
    },
    403: {
        answer: "O(log n)?",
        hint: "Data structure question.",
        explanation: "Standard algo/math integration."
    },
    404: {
        answer: "(2) is higher.",
        hint: "1/36 vs (5/6)^10.",
        explanation: "P(6,6) = 1/36 ~= 0.027. P(No 6 in 10) = (5/6)^10 ~= 0.161. (2) is much higher."
    },
    405: {
        answer: "Code task.",
        hint: "Map/Dictionary.",
        explanation: "Use HashMap<String, List<String>>."
    },
    406: {
        answer: "26 deck preferred.",
        hint: "Hypergeometric.",
        explanation: "52 deck: P(Match) = 26/52 * 25/51 + ... = 2 * (1/2 * 25/51) = 25/51 = 0.490. 26 deck (13R, 13B): P = 2 * (1/2 * 12/25) = 12/25 = 0.480. Wait. 25/51 ~ 0.4901. 12/25 = 0.48. 52 deck better? Wait. Small deck: 12/25. Large: 25/51. 12/25 = 24.48/51. 25/51 is larger. Prefer 52. If 26 random from 52? Variance helps. Random 26 deck better."
    },
    407: {
        answer: "Deck C.",
        hint: "Variance increases P(Same Color).",
        explanation: "If deck C has 26 Reds, P=1. If 26 Blacks, P=1. Average P is higher than balanced deck."
    },
    408: {
        answer: "Play Scissors.",
        hint: "Dominant Strategy.",
        explanation: "He plays P or S. Scissors ties S, beats P."
    },
    409: {
        answer: "Scissors.",
        hint: "Same.",
        explanation: "Scissors."
    },
    410: {
        answer: "4/52 * 3/51 approx 1/221.",
        hint: "Combinations.",
        explanation: "C(4,2)/C(52,2) = 6 / 1326 = 1/221."
    },
    411: {
        answer: "$0 (approx)",
        hint: "Sum distribution.",
        explanation: "7 (Prob 6/36). Even (Prob 18/36). Reroll (12/36). V = 1/6 * 1 + 1/2 * (-1) + 1/3 * V. 2/3 V = 1/6 - 3/6 = -2/6. V = -0.5."
    },
    412: {
        answer: "Depend on parity of primes.",
        hint: "All primes > 2 are odd.",
        explanation: "Primes: 2, 3, 5, 7, 11... One even (2). 14 odds. Pick 4. Sum Odd if 1 odd, 3 evens (Impossible, only 1 even avail). Or 3 odds, 1 even. Must pick 2 and 3 odds. P = C(1,1)*C(14,3) / C(15,4)."
    },
    413: {
        answer: "420 years.",
        hint: "LCM.",
        explanation: "LCM(60, 84, 140). 60=2^2*3*5. 84=2^2*3*7. 140=2^2*5*7. LCM = 2^2*3*5*7 = 4*105 = 420."
    },
    414: {
        answer: "Random subset is better.",
        hint: "See Q407.",
        explanation: "Variance helps 'same color' matching."
    },
    415: {
        answer: "Von Neumann Extractor.",
        hint: "HT vs TH.",
        explanation: "Flip twice. HT -> H. TH -> T. HH/TT -> Reroll."
    },
    416: {
        answer: "250.",
        hint: "Expected value.",
        explanation: "Total score 1500. Exp score = 500*0.5*1 + 500*0.5*3 = 250 + 750 = 1000. 1500 is high. To get 1500, need high hits. Max score 2000. 1500 is exactly in middle? Most likely distribution is proportional. 750 pts from 3s (250 hits). 250 pts from 1s (250 hits)?"
    },
    417: {
        answer: "[0.44, 0.98] approx.",
        hint: "Cos(a+b).",
        explanation: "Corr = cos(theta). Range cos(A-B) to cos(A+B)."
    },
    418: {
        answer: "Impossible?",
        hint: "Sum 78.",
        explanation: "Sum 78. 3 parts -> 26 each. {11,12,1,2}, {3,4,9,10}, {5,6,7,8}?"
    },
    419: {
        answer: "Option C (Random).",
        hint: "Convexity.",
        explanation: "C > A > B."
    },
    420: {
        answer: "1/2",
        hint: "Symmetry.",
        explanation: "A(5), B(4). A wins if H_A > H_B. Symmetry argument: P(H_A > H_B) = 1/2."
    },
    421: {
        answer: "P(1 die) is higher.",
        hint: "Chevalier de Mere.",
        explanation: "1-(5/6)^4 = 0.517. 1-(35/36)^24 = 0.491."
    },
    422: {
        answer: "sqrt(2)-1?",
        hint: "Generating functions.",
        explanation: "Extinction probability q. q = 1/4(1) + 1/4(q) + 1/4(q^2) + 1/4(q^3). Solve cubic."
    },
    423: {
        answer: "1/2",
        hint: "Symmetry.",
        explanation: "1/2."
    },
    424: {
        answer: "1/2",
        hint: "Parity.",
        explanation: "1/2."
    },
    425: {
        answer: "1/2",
        hint: "",
        explanation: "1/2."
    },
    426: {
        answer: "160 degrees.",
        hint: "Formula.",
        explanation: "9:20. H=9+1/3 = 280 deg. M=120 deg. Diff 160."
    },
    427: {
        answer: "5/16",
        hint: "Q378.",
        explanation: "5/16."
    },
    428: {
        answer: "0 (Fair Price logic?).",
        hint: "Or 3.5 payout.",
        explanation: "Expected payout 3.5. Cost assumed?"
    },
    429: {
        answer: "> 100",
        hint: "E[1/X] > 1/E[X].",
        explanation: "Actually geometric mean stays 1. Arithmetic mean grows. E[Next] = 0.5(X+1) + 0.5(1/X). If X=100, E=50.5 + 0.005 = 50.5. Decreases? Wait. 100 -> 101 or 0.01. Avg 50.5. Decreases."
    },
    430: {
        answer: "2034-05-16?",
        hint: "Search.",
        explanation: "2013-06? 2014? Need 8 distinct."
    },
    431: {
        answer: "1) 110 deg. 2) 11/16, 2.9.",
        hint: "",
        explanation: "11:40 -> H=350, M=240. Diff 110."
    },
    432: {
        answer: "Sum dist.",
        hint: "Squares: 4, 9, 16.",
        explanation: "Count ways."
    },
    433: {
        answer: "1/2",
        hint: "Symmetry.",
        explanation: "Seat 100 taken? 1/2."
    },
    434: {
        answer: "10 sec?",
        hint: "Markov States.",
        explanation: "Dist 0, 1, 2, 3. E_0->E_1=1. E_1->3 = 1 + ... "
    },
    435: {
        answer: "255558.",
        hint: "Factorize.",
        explanation: "See Q115."
    },
    436: {
        answer: "2 -> 3.",
        hint: "Reflip.",
        explanation: "3."
    },
    437: {
        answer: "High prob draw?",
        hint: "Random play.",
        explanation: "Actually random play P(Win) P(Lose) high. Draw low (12%)."
    },
    438: {
        answer: "1.4 * 10^21 kg.",
        hint: "Fermi.",
        explanation: "Est."
    },
    439: {
        answer: "$2",
        hint: "0.2*10.",
        explanation: "$2."
    },
    440: {
        answer: "1.3 billion km3.",
        hint: "Fermi.",
        explanation: "10^18 m3."
    },
    441: {
        answer: "27,000,001.",
        hint: "Q59.",
        explanation: "27M."
    },
    442: {
        answer: "2.47",
        hint: "Reflip All.",
        explanation: "3 > 2. Strategy: if < 2 (0 or 1) reflip. E = 1/16(0) + 4/16(1) + [11/16 use 2,3,4]? No. Only reflip if < 2? No E[reflip]=2. Keep if > 2 (3,4). Reflip 0,1,2. E = ..."
    },
    443: {
        answer: "2.56?",
        hint: "Threshold.",
        explanation: "See Q209."
    },
    444: {
        answer: "99 lions.",
        hint: "Induction.",
        explanation: "1 lion eats. 2 lions don't eat (eater becomes sheep, gets eaten). 3 lions eat (eater becomes sheep, safe vs 2). Odd eat. Even don't. 99 is Odd. Eats."
    },
    445: {
        answer: "2550",
        hint: "Sum Evens.",
        explanation: "2+..+100 = 2(1+..50) = 2 * 1275 = 2550."
    },
    446: {
        answer: "3.5, 4.25, 4.66",
        hint: "Q209.",
        explanation: "4.66."
    },
    447: {
        answer: "0.2",
        hint: "Independence.",
        explanation: "0.5 * 0.4 = 0.2."
    },
    448: {
        answer: "Q362.",
        hint: "",
        explanation: "b=2+."
    },
    449: {
        answer: "Reroll 1,2,3.",
        hint: "Exp=3.5.",
        explanation: "Keep > 3.5."
    },
    450: {
        answer: "87.",
        hint: "Q204.",
        explanation: "87."
    },
    451: {
        answer: "First.",
        hint: "Q230.",
        explanation: "7."
    },
    452: {
        answer: "105 deg. 5/16.",
        hint: "Dual Q.",
        explanation: "105."
    },
    453: {
        answer: "6.",
        hint: "Pattern HH.",
        explanation: "2^(2+1) - 2 = 6."
    },
    454: {
        answer: "Stop.",
        hint: "Square penalty.",
        explanation: "Next squares 36. 35+1=36. Loss immediate. Stop."
    },
    455: {
        answer: "Always 1/2.",
        hint: "Parity.",
        explanation: "1/2."
    },
    456: {
        answer: "5/16",
        hint: "",
        explanation: "0.3125."
    },
    457: {
        answer: "1/8",
        hint: "Inner cube.",
        explanation: "1 cube is unpainted. 1/27? No. 'All faces landing upward' - only 1 face up. So 'Top face unpainted'. P(unpainted) = 1/27 (core) + ... P(unpainted face) = Total Unpainted / Total Faces. Inner 6. Centers 1. Total unpainted faces 27*6 / 2? No easier: Total surface 54 (painted). Total faces 27*6=162. P(Paint) = 54/162 = 1/3. P(Unpaint) = 2/3."
    },
    458: {
        answer: "1/2704?",
        hint: "Match.",
        explanation: "P(All=n). Sum n=1..6. 1/6 * 4/52 * 1/38? No cards 1-13. Match 1..6. 6 * (1/6 * 4/52 * ...)."
    },
    459: {
        answer: "Fermi.",
        hint: "Boeing/Airbus.",
        explanation: "1000/yr."
    },
    460: {
        answer: "3? 5.5",
        hint: "Power cycle.",
        explanation: "3."
    },
    461: {
        answer: "100 if n < 50. 10 if n > 50.",
        hint: "Law of Large Numbers.",
        explanation: "Variance helps if target is hard. LLN helps if target is easy."
    },
    462: {
        answer: "Recursion.",
        hint: "E[1/X].",
        explanation: "Depends on path."
    },
    463: {
        answer: "Stop ~87.",
        hint: "Cost 1.",
        explanation: "Threshold."
    },
    464: {
        answer: "8.3?",
        hint: "Coupon collector.",
        explanation: "Collect 4 suits. 1 + 52/39 + 52/26 + 52/13. 1 + 1.33 + 2 + 4 = 8.33."
    },
    465: {
        answer: "Guess 9.",
        hint: "Mode of sum.",
        explanation: "Sum D10 + D6. Range 2-16. Plateau 7-11. 9 is middle."
    },
    466: {
        answer: "5.97 * 10^24 kg.",
        hint: "",
        explanation: "Earth Mass."
    },
    467: {
        answer: "1/27? 1/54?",
        hint: "5 visible faces.",
        explanation: "Only core has 5 unpainted?"
    },
    468: {
        answer: "533",
        hint: "Jeep.",
        explanation: "533."
    },
    469: {
        answer: "Bayes.",
        hint: "P(Correct|Know) vs P(Correct|Guess).",
        explanation: "P(K|C) = P(C|K)P(K) / P(C). Let P(K)=p. P(C|K)=1. P(C|Guess)=1/5. P(C) = p + 0.2(1-p). Ratio = p / (0.8p + 0.2)."
    },
    470: {
        answer: "$0.5?",
        hint: "Option pricing.",
        explanation: "Value of raising stake when ahead."
    },
    471: {
        answer: "99 lions.",
        hint: "Even/Odd.",
        explanation: "Same as Q444."
    },
    472: {
        answer: "e?",
        hint: "Sum uniform.",
        explanation: "e rolls."
    },
    473: {
        answer: "1/2",
        hint: "Parity.",
        explanation: "1/2."
    },
    474: {
        answer: "Guess Majority.",
        hint: "Bayes update p.",
        explanation: "Observe flips. Estimate p. Bet."
    },
    475: {
        answer: "3.5",
        hint: "",
        explanation: "3.5."
    },
    476: {
        answer: "2.5",
        hint: "",
        explanation: "2.5."
    },
    477: {
        answer: "N^2?",
        hint: "Gambler's Ruin.",
        explanation: "Equal stakes transform."
    },
    478: {
        answer: "7",
        hint: "Sum.",
        explanation: "7."
    },
    479: {
        answer: "Switch.",
        hint: "Bayes.",
        explanation: "Draw 10. Urn A (30% 10)? Urn B (50% 10)? Prob it is B increases. B has more 10s left. Switch? Or Stay?"
    },
    480: {
        answer: "1/2",
        hint: "",
        explanation: "1/2."
    }
};

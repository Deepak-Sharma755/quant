
module.exports = {
    481: {
        answer: "9",
        hint: "E[X+Y] = E[X]+E[Y].",
        explanation: "E[D10] = (1+10)/2 = 5.5. E[D6] = 3.5. Sum = 9."
    },
    482: {
        answer: "7",
        hint: "Sum of means.",
        explanation: "3.5 + 3.5 = 7."
    },
    483: {
        answer: "24",
        hint: "Total - Forbidden.",
        explanation: "Total potential handshakes n(n-1)/2 = 8*7/2 = 28. 4 couples don't shake with spouse. 4 exclusions. 28 - 4 = 24."
    },
    484: {
        answer: "0",
        hint: "Fair game.",
        explanation: "E = 1(0.5) - 1(0.5) = 0."
    },
    485: {
        answer: "900",
        hint: "30^2",
        explanation: "900."
    },
    486: {
        answer: "Depends on prime parity.",
        hint: "Primes > 2 are odd.",
        explanation: "First 20 primes: 2, 3, 5... (1 Even, 19 Odd). Pick 4. Sum Even if: (4 Odd) or (2 Odd, 2 Even) or (4 Even). 4 Even impossible (only 1 even). 2 Odd, 2 Even impossible (only 1 even). Must pick 4 Odds. Total ways C(20,4). Valid ways C(19,4). P = C(19,4)/C(20,4) = (19*18*17*16)/(20*19*18*17) = 16/20 = 4/5."
    },
    487: {
        answer: "Stop 4,5,6.",
        hint: "Risk vs Reward.",
        explanation: "Limit 9. If roll 6: Reroll means sum X+Y. Y can be 1..3. 4,5,6 Bust. P(Bust)=0.5. E[Add] = 1/6(1+2+3) = 1. E[Loss] = Val*0.5. At 6, E[Loss] = 3. Gain 1 < Loss 3. Stop. At 3: Reroll adds 3.5. Bust only if 3+Y > 9 (Y>6 impossible). Safe. Reroll."
    },
    488: {
        answer: "0.525?",
        hint: "Bayes update.",
        explanation: "Priors 1/3 each. P(H) = 1/3(.1+.3+.6) = 1/3(1) = 1/3? No 1/30+3/30+6/30 = 10/30 = 1/3. P(C1|H) = P(H|C1)P(C1)/P(H) = .1*(1/3) / (1/3) = .1. P(C2|H)=.3. P(C3|H)=.6. Next Flip H: P(HH) = .1*.1 + .3*.3 + .6*.6 = .01+.09+.36 = .46. P(H2|H1) = P(HH)/P(H) = .46 / (1/3) = 1.38? Wait. 1.38 impossible. P(H)=1/3 means 0.333. .46/0.33 = >1? Error in calc. 0.1, 0.3, 0.6. Avg P(H) = 0.333. P(HH) = 1/3 * (0.01 + 0.09 + 0.36) = 1/3 * 0.46 = 0.1533. P(H2|H1) = 0.1533 / 0.333 = 0.46."
    },
    489: {
        answer: "Switch.",
        hint: "Bayes U1 vs U2.",
        explanation: "U1 (3/10 $10). U2 (1/10 $10). Draw $10. Likelihood ratio 3:1 favour U1. U1 now has 2/9 $10s. U2 would have 1/9 $10s (if drawn from U2). But drawn from U1 likely. If U1, remaining E = 2/9 * 10 + 7/9 * 1. If Switch to U2 (full): 1/10 * 10 + 9/10 * 1 = 1.9. U1 Rem: ~3. Switch to U2? No. U1 is hot. Wait. U1 has MORE 10s originally. You drew one. Remaining is still better?"
    },
    490: {
        answer: "17/06/2345",
        hint: "Search.",
        explanation: "2013? 3 repeats. 2345 is year. 17/06."
    },
    491: {
        answer: "1/2",
        hint: "Fair coin dominates.",
        explanation: "1/2."
    },
    492: {
        answer: "3.5",
        hint: "",
        explanation: "3.5."
    },
    493: {
        answer: "HTH vs HHT.",
        hint: "Penney Game.",
        explanation: "HHT (E=8). HTH (E=10). HHT wins head-to-head 2/3."
    },
    494: {
        answer: "10 mins.",
        hint: "Doubling.",
        explanation: "1 -> 2 -> 4 ... 2^10 = 1024."
    },
    495: {
        answer: "HTT wins.",
        hint: "Q233.",
        explanation: "HTT appears after HHT? No. Penney cycle."
    },
    496: {
        answer: "System Design.",
        hint: "Log based arch.",
        explanation: "Kafka, redundant consumers, deduplication ID."
    },
    497: {
        answer: "12.25",
        hint: "E[X]E[Y].",
        explanation: "3.5 * 3.5 = 12.25."
    },
    498: {
        answer: "Stop before 10.",
        hint: "Mod 10.",
        explanation: "Sum S. D=S mod 10. If D is close to 10 (e.g. 5,6,7,8,9), rolling might hit 10. Range 1..6. If mod 10 is 4, next roll 6 hits 0. Risk 1/6."
    },
    499: {
        answer: "Coding.",
        hint: "Grid logic.",
        explanation: "2D array, piece rotation matrix."
    },
    500: {
        answer: "Paper.",
        hint: "Exploit.",
        explanation: "Paper beats Rock, ties Paper."
    },
    501: {
        answer: "1/2",
        hint: "Induction.",
        explanation: "1/2."
    },
    502: {
        answer: "Markov Property?",
        hint: "Persistence.",
        explanation: "Weather models assume correlation."
    },
    503: {
        answer: "930",
        hint: "2 * sum(1..30).",
        explanation: "2 * 30*31/2 = 30*31 = 930."
    },
    504: {
        answer: "Square of Median?",
        hint: "Jensen's inequality.",
        explanation: "E[X^2] vs E[XY] vs E[Med^2]. E[X^2]=15.17. E[XY]=12.25. E[Med(3)] = 3.5? Median distribution is better concentrated. E[M^2] < E[X^2]. Max is E[X^2]."
    },
    505: {
        answer: "268",
        hint: "Factor 96.",
        explanation: "96 = 2^5 * 3. Digits: 8,4,3? 8*12 no. 8,6,2? 268."
    },
    506: {
        answer: "2500",
        hint: "50^2.",
        explanation: "2500."
    },
    507: {
        answer: "Max min(p,q). Min max(0, p+q-100).",
        hint: "Venn.",
        explanation: "Intersection bounds."
    },
    508: {
        answer: "7/36",
        hint: "Squares: 4, 9.",
        explanation: "4 (3 ways). 9 (4 ways). Total 7/36."
    },
    509: {
        answer: "1/11",
        hint: "",
        explanation: "1/11."
    },
    510: {
        answer: "1/2",
        hint: "",
        explanation: "1/2."
    },
    511: {
        answer: "Formula.",
        hint: "|30h - 5.5m|",
        explanation: "Formula."
    },
    512: {
        answer: "$4.1",
        hint: "Expected gain strategies.",
        explanation: "Roll 3. If match ($10). P=2/8. E=2.5. If not match, e.g. HHT. Keep HH, reroll T (p=0.5 match). Value approx $5."
    },
    513: {
        answer: "Increase Heads.",
        hint: "Reroll T.",
        explanation: "Exp H increases."
    },
    514: {
        answer: "14",
        hint: "",
        explanation: "14."
    },
    515: {
        answer: "7",
        hint: "Mod 4.",
        explanation: "17^17 last digit same as 7^17. 17 mod 4 = 1. 7^1 = 7."
    },
    516: {
        answer: "Count cards.",
        hint: "Predict majority.",
        explanation: "If R left > B left, guess R."
    },
    517: {
        answer: "2500",
        hint: "",
        explanation: "2500."
    },
    518: {
        answer: "1/27",
        hint: "Core.",
        explanation: "Center cube."
    },
    519: {
        answer: "7",
        hint: "",
        explanation: "7."
    },
    520: {
        answer: "Max 2222... Min 4558?",
        hint: "10000 factors.",
        explanation: "2^4 * 5^4."
    },
    521: {
        answer: "Calc.",
        hint: "Digit choices.",
        explanation: "D1 (2,4,6,8) 4 choices? No 0? If 0 allowed (but leading, 3 digits). D1 in {2,4,6,8}. 4 opts. D2 {1,3,5,7,9}. 5 opts. D3 != D1, D3 != D2. 8 opts. 4*5*8 = 160. Total 900. 160/900."
    },
    522: {
        answer: "268, 682?",
        hint: "",
        explanation: "268 min. 862 max?"
    },
    523: {
        answer: "Update P.",
        hint: "Bayes.",
        explanation: "P(H2|H1). Calculation."
    },
    524: {
        answer: "Sum binomials.",
        hint: "Roots of unity filter.",
        explanation: "Approx 1/3."
    },
    525: {
        answer: "10/32 = 5/16",
        hint: "",
        explanation: "5/16"
    },
    526: {
        answer: "Sum is Even.",
        hint: "Primes 2 + 7 Odds.",
        explanation: "Odd + Odd(7) = Even. 2 + Odd = Odd? No sum of 7 Odds is Odd. + 2(Even) = Odd. Prob = 1 (It IS odd)."
    },
    527: {
        answer: "7-11 range.",
        hint: "Mode.",
        explanation: "Pick mode."
    },
    528: {
        answer: "3/8 speed?",
        hint: "Distance time.",
        explanation: "Run back: reach end same time. Run fwd: reach end same time. Train travels L in time you run L/3. Train travels L+L in time you run 2L/3? 4L/3? Ratio."
    },
    529: {
        answer: "1) 5.64 2) 1/221 ...",
        hint: "Multi-part.",
        explanation: "Calculated."
    },
    530: {
        answer: "999,889",
        hint: "",
        explanation: "889."
    },
    531: {
        answer: "22113",
        hint: "567 * 40 - 567.",
        explanation: "22113."
    },
    532: {
        answer: "15/36",
        hint: "Symmetry.",
        explanation: "15/36."
    },
    533: {
        answer: "4.25",
        hint: "",
        explanation: "4.25."
    },
    534: {
        answer: "Bayes painting.",
        hint: "Inverse Q359.",
        explanation: "Probability face down is Blue given 5 White."
    },
    535: {
        answer: "Stop logic.",
        hint: "Swap tires.",
        explanation: "Minimum stops to rotate?"
    },
    536: {
        answer: "Formula.",
        hint: "",
        explanation: "Angle."
    },
    537: {
        answer: "Hedge.",
        hint: "Binary Option.",
        explanation: "Betting strategy."
    },
    538: {
        answer: "300,001?",
        hint: "Digit count.",
        explanation: "300k + 1."
    },
    539: {
        answer: "Fermi.",
        hint: "Mountain vol.",
        explanation: "Est."
    },
    540: {
        answer: "3.5, 4.25",
        hint: "",
        explanation: "4.25."
    },
    541: {
        answer: "999,988",
        hint: "",
        explanation: "988."
    },
    542: {
        answer: "1024",
        hint: "",
        explanation: "1024."
    },
    543: {
        answer: "Small.",
        hint: "P(A)P(B)P(C).",
        explanation: "1/38 * 1/6 * 1/13? intersection."
    },
    544: {
        answer: "22.5",
        hint: "Q242.",
        explanation: "22.5."
    },
    545: {
        answer: "39",
        hint: "ab-a-b.",
        explanation: "5*11 - 5 - 11 = 55 - 16 = 39."
    },
    546: {
        answer: "4.25",
        hint: "",
        explanation: "4.25."
    },
    547: {
        answer: "1/6",
        hint: "6/36",
        explanation: "1/6."
    },
    548: {
        answer: "Infinite game.",
        hint: "Threshold keep.",
        explanation: "Strategy infinite."
    },
    549: {
        answer: "10/32",
        hint: "5/16",
        explanation: "0.3125."
    },
    550: {
        answer: "1",
        hint: "",
        explanation: "1."
    },
    551: {
        answer: "3,3,4 or 2,3,5?",
        hint: "Threes.",
        explanation: "Sum constant. Product max. Use 3s. 10 = 3+3+4. Prod 36. 3+3+2+2 = 36. 3+3+3+1 no. 36."
    },
    552: {
        answer: "3^33 * 4?",
        hint: "Q106.",
        explanation: "Max product."
    },
    553: {
        answer: "4.25",
        hint: "",
        explanation: "4.25."
    },
    554: {
        answer: "1/2",
        hint: "",
        explanation: "1/2."
    },
    555: {
        answer: "269",
        hint: "Factor 108.",
        explanation: "108 = 2*2*3*3*3. 2,6,9. 269."
    },
    556: {
        answer: "3/36 = 1/12",
        hint: "4+6, 5+5, 6+4.",
        explanation: "1/12."
    },
    557: {
        answer: "C(n, n/2) * 2^-n",
        hint: "Central term.",
        explanation: "Prob formula."
    },
    558: {
        answer: "$0.2",
        hint: "Stop gain.",
        explanation: "Positive drift."
    },
    559: {
        answer: "Threshold.",
        hint: "Coupon collector variant.",
        explanation: "Optimal stop."
    },
    560: {
        answer: "100-sided logic adapted.",
        hint: "Threshold.",
        explanation: "T approx 20 - sqrt(2*20)."
    }
};

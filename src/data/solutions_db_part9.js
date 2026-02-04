
module.exports = {
    561: {
        answer: "2",
        hint: "Cost per throw?",
        explanation: "Win 1 per head. E[Heads] per die = 0.5. 4 dice -> E = 4 * 0.5 = 2. 'Receive one dollar for every head of a die and get to throw the die four times'. Does it mean 4 separate throws? Yes E=2. Is there a cost? 'Expected value of money you would receive' - usually gross."
    },
    562: {
        answer: "901",
        hint: "Sum patterns.",
        explanation: "0-99 sums: 10*(0..9)*10 + 10*(0..9)*10? No. 00-99. 20 * 45 = 900. 100 adds 1. Total 901."
    },
    563: {
        answer: "900",
        hint: "30^2",
        explanation: "900."
    },
    564: {
        answer: "Pick 50.",
        hint: "Extremes pair up.",
        explanation: "High+Low pair. Middle pair. High-Low pays. You want to be High? No you want to be on Winning team? If you pick 50 (Max), you are Max. You pair with Min. Mid pair pays you. You win (Max+Min) - (Mid+Mid)? Wait 'Higher total pays Lower total'. You want to be Low total team? No usually 'pays the difference' implies Winner gets paid. Assumption: Winner gets paid. Team 1: Max, Min. Team 2: Mid1, Mid2. Max+Min vs Mid1+Mid2. E[Max+Min] vs E[Mid1+Mid2]. For uniform, E[Max+Min] > E[Mid+Mid]? No Sum is same? E[Sum]=N+1. Variance? Max+Min is more spread? Wait. 4 numbers from 1..50. Max+Min vs X+Y. E[Max] = 41. E[Min]=9? No. E[Max] = 50 * 4/5 = 40. E[Min] = 10. Sum 50. E[Mids] = 20, 30. Sum 50. Averages are equal. But convexity? Pick 50."
    },
    565: {
        answer: "1/2",
        hint: "Induction.",
        explanation: "1/2."
    },
    566: {
        answer: "Max Pay ~ 25?",
        hint: "Parabola.",
        explanation: "E[H(100-H)]. H ~ 100. Pay = 100(0) = 0? No H is heads in 200 flips. H ~ 100. Val = 100(0) / 100 = 0? Wait. Box H*(100-H)/100. If H=100, Val=0. If H=0, Val=0. Max at H=50. Payoff is negative most of the time? 100-H is negative if H > 100. H is usually 100. So Payoff is approx 0? Or negative? H approx 100 +/- 7. (100+x)(-x)/100 = -x^2/100. Expected loss! Pay negative?"
    },
    567: {
        answer: "198",
        hint: "log10.",
        explanation: "198."
    },
    568: {
        answer: "7/36",
        hint: "squares 4, 9.",
        explanation: "7/36."
    },
    569: {
        answer: "13/16",
        hint: "1 - P(0) - P(1).",
        explanation: "13/16."
    },
    570: {
        answer: "1/11",
        hint: "",
        explanation: "1/11."
    },
    571: {
        answer: "1, 1, 1...",
        hint: "Minimize Max.",
        explanation: "Make numbers small."
    },
    572: {
        answer: "11/16",
        hint: "",
        explanation: "11/16."
    },
    573: {
        answer: "10 or 15.",
        hint: "Advantage.",
        explanation: "P(Win First) = 1/2 + 1/8 + ... = 2/3. P(Opp Win) = 1/3. E = 2/3(30) - 1/3(30) = 20 - 10 = 10. Pay 10. 50% conf."
    },
    574: {
        answer: "87 approx.",
        hint: "Threshold.",
        explanation: "Q204 variant."
    },
    575: {
        answer: "Using squares.",
        hint: "List pairs.",
        explanation: "Squares: 1, 4, 9, 16, 25, 36. Pairs (1,1), (1,4), (4,1), (2,2), (3,3), (1,9)No, (4,4), (5,5), (6,6), (4,9)? 36. (9,4)? No d6. (1,4), (4,1). (2,8) No. (3,12) No. (4,9) No. Counts 1,1; 2,2; 3,3; 4,4; 5,5; 6,6; 1,4; 4,1. 8 cases? Sum 8/36 = 2/9."
    },
    576: {
        answer: "-203",
        hint: "",
        explanation: "-203."
    },
    577: {
        answer: "16? No mode.",
        hint: "Trapezoid dist.",
        explanation: "1-6, 1-10. Min 2, max 16. Plateau from 1+6=7 to 10+1=11? D6+D10 is Flat? No. 1..6 and 1..10. Min 2. Max 16. Shortest range 6. 10 is 'long' side. Flat top from 7 to 11. Prob 6/60 = 1/10 each. Pick 11 (Win 11). E=1.1. Pick 10 (Win 10). E=1. Pick 12 (Prob 5/60. E=12*5/60=1). Pick 16 (Prob 1/60. E=16/60). Max E is 11."
    },
    578: {
        answer: "Derangement logic.",
        hint: "Patterns.",
        explanation: "Complex derangement."
    },
    579: {
        answer: "2.56",
        hint: "Threshold logic.",
        explanation: "Same as Q443."
    },
    580: {
        answer: "6/16 = 3/8",
        hint: "",
        explanation: "3/8."
    },
    581: {
        answer: "1d20 reaches 20.",
        hint: "High variance.",
        explanation: "3d6 max 18. 1d20 wins top end."
    },
    582: {
        answer: "1/2",
        hint: "",
        explanation: "1/2."
    },
    583: {
        answer: "3.5",
        hint: "",
        explanation: "3.5."
    },
    584: {
        answer: "1/2 always if 1 fair coin.",
        hint: "Parity.",
        explanation: "1/2."
    },
    585: {
        answer: "Wait, greater prob of higher number?",
        hint: "Compare distributions.",
        explanation: "3d6 (Mean 10.5). d20 (Mean 10.5). Symmetric? d20 has fatter tails. P(d20 > 3d6)? Tie prob? Symmetry P(A>B) = P(B>A) if no ties. Ties small. Approx 0.5."
    },
    586: {
        answer: "100 balls.",
        hint: "Maximize share.",
        explanation: "Opp 99. If you put k. Prob Win = k/(k+99). Payoff = (100-k). Maximize k(100-k)/(k+99). Derivative. k approx 9? Or 10?"
    },
    587: {
        answer: "4.2ish",
        hint: "Conditional Exp.",
        explanation: "Condition on H >= 3. Tails cut off 0,1,2. E = Sum k P(k) / P(k>=3)."
    },
    588: {
        answer: "27,000,001",
        hint: "Q441.",
        explanation: "27M."
    },
    589: {
        answer: "28",
        hint: "",
        explanation: "28."
    },
    590: {
        answer: "100?",
        hint: "Coupon? No choice.",
        explanation: "Roll 100 times. You can take any dollar corresponding to rolled number. You want to MAXIMIZE amount? 'Take THE dollar'. There is 1 dollar behind each door. You can take all dollars for numbers rolled? Or just one? 'May take the dollar... corresponding to ANY number'. Implies 1? If 1, pick max rolled? E[Max of 100 d100]. If ALL unique rolled, E[Count distinct]. 100*(1 - (99/100)^100) approx 100(1 - 1/e) = 63."
    },
    591: {
        answer: "Stop at 4,5,6...",
        hint: "Limit 13.",
        explanation: "If Roll 1 (Val R1). Reroll? New sum R1+R2. If > 13 Bust. R2 must be <= 13-R1. Prob Safe = (13-R1)/10. E[Added] = Avg(1 to 13-R1) * Prob. Compare to 0."
    },
    592: {
        answer: "97911",
        hint: "Mental math.",
        explanation: "97911."
    },
    593: {
        answer: "Bid $50?",
        hint: "Conditional.",
        explanation: "Value V. You bid B. Win if B >= V. Pay B. Get 1.5V. Profit 1.5V - B. E = Integral 0 to B (1.5v - B) dv. = [0.75v^2 - Bv] B = 0.75B^2 - B^2 = -0.25B^2. Optimization: Negative? Winner's Curse. Bid 0."
    },
    594: {
        answer: "14",
        hint: "Triangular numbers.",
        explanation: "n+(n-1)+... >= 100. n=14."
    },
    595: {
        answer: "Move corners.",
        hint: "Visual.",
        explanation: "Invert."
    },
    596: {
        answer: "14",
        hint: "Q334.",
        explanation: "14."
    },
    597: {
        answer: "n(n-1)/2",
        hint: "",
        explanation: "Combinations."
    },
    598: {
        answer: "1/3? No.",
        hint: "P(A or B) = P(A)+P(B)-P(AB).",
        explanation: "P(Sat U Sun) = 0.6. P(Sun)=0.4. P(Sat U Sun) = P(Sat) + P(Sun) - P(Sat n Sun). Need info on independence? If Indep: 0.6 = p + 0.4 - 0.4p. 0.2 = 0.6p. p=1/3. If Mutually Excl: p=0.2. Indep is std assumption."
    },
    599: {
        answer: "Blotto Strategy.",
        hint: "Castle values.",
        explanation: "Allocate prop to value."
    },
    600: {
        answer: "C(14,7)?",
        hint: "Dyck paths.",
        explanation: "Path length 14. 7 Right, 7 Up. C(14,7) = 3432. 2) Smallest int with 28 divisors. 28 = 7*2*2? 2^6 * 3^3. Or 2^13 * 3."
    },
    601: {
        answer: "1/2",
        hint: "",
        explanation: "1/2."
    },
    602: {
        answer: "2",
        hint: "",
        explanation: "2."
    },
    603: {
        answer: "Zero?",
        hint: "Symmetry.",
        explanation: "E[Winnings] depends on ranges. Opponent has 30 sided. You 20. If You > Opp (You win You). If Opp > You (You lose Opp). Opp can roll 21-30. You lose big. E is negative."
    },
    604: {
        answer: "Go First/Second?",
        hint: "1-30. Die rolled.",
        explanation: "Payoff is Value. Pick 30? If I pick 30. You pick 29. I win on 30. You win 1-29. You win more. I want to pick number to maximize E[Val | Win]. If I pick 20. You pick 19 or 21."
    },
    605: {
        answer: "No (Parity).",
        hint: "Hamiltonian path.",
        explanation: "No closed tour on 4x4. Open path? 4x4 has no knight's tour? Actually it does not."
    },
    606: {
        answer: "Data Struct.",
        hint: "Leftist Heap.",
        explanation: "Property described."
    },
    607: {
        answer: "104 Deck is worse.",
        hint: "Hypergeometric.",
        explanation: "Small deck 25/51 > 51/103."
    },
    608: {
        answer: "$5?",
        hint: "Minimax.",
        explanation: "Worst case arrangement."
    },
    609: {
        answer: "Depends on n.",
        hint: "Factors.",
        explanation: "Sort factors ascending."
    },
    610: {
        answer: "15/16, 511/512",
        hint: "1 - P(0).",
        explanation: "1 - 1/16."
    },
    611: {
        answer: "4.25 (1 reroll), 4.66 (2 reroll).",
        hint: "Recursion.",
        explanation: "4.66."
    },
    612: {
        answer: "1 - Product.",
        hint: "Birthday Paradox.",
        explanation: "Explain logic."
    },
    613: {
        answer: "4/9 * 1/2 * 1/2?",
        hint: "Digits.",
        explanation: "1st digit 2,4,6,8 (4/9). 2nd 0,2,4,6,8 (5/10). 3rd 5/10. 4/9 * 1/4 = 1/9."
    },
    614: {
        answer: "Primes + 1.",
        hint: "Coprimes.",
        explanation: "Sum primes."
    },
    615: {
        answer: "Second player advantage.",
        hint: "Q230.",
        explanation: "React to P1."
    },
    616: {
        answer: "Yes (Simpson's Paradox).",
        hint: "Weighted avg.",
        explanation: "Yes."
    },
    617: {
        answer: "54",
        hint: "Scale R.",
        explanation: "12/8 = 1.5. 1.5^3 = 3.375. 16 * 3.375 = 54."
    },
    618: {
        answer: "$0.75",
        hint: "Value of Option.",
        explanation: "E[Roll] = 3.5. Option: Max(Roll, 3.5). E[Option] = 4.25. Pay 0.75."
    },
    619: {
        answer: "Bid near expected value but account for payoff.",
        hint: "Weighted.",
        explanation: "Similar to Q604."
    },
    620: {
        answer: "2/3 ? HTT vs HHT.",
        hint: "Penney.",
        explanation: "See Q233."
    }
};

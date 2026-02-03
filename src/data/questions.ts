export interface Question {
    id: number;
    title: string;
    content: string;
    category: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    answer?: string;
    requiresLogin?: boolean;
}

export const questions: Question[] = [
    {
        id: 1,
        title: "Coin Toss Probability",
        content: "What is the expected number of coin flips to get two heads in a row?",
        category: "Probability",
        difficulty: "Medium",
        answer: "6",
        requiresLogin: false
    },
    {
        id: 2,
        title: "Dice Rolling",
        content: "You roll a fair 6-sided die. What is the probability of rolling a 6 given that the number is even?",
        category: "Probability",
        difficulty: "Easy",
        answer: "1/3",
        requiresLogin: false
    },
    {
        id: 3,
        title: "Mental Math",
        content: "What is 37 * 37?",
        category: "Mental Math",
        difficulty: "Easy",
        answer: "1369",
        requiresLogin: true
    },
    {
        id: 4,
        title: "Card Drawing",
        content: "From a standard deck of 52 cards, two cards are drawn without replacement. What is the probability both are aces?",
        category: "Probability",
        difficulty: "Medium",
        answer: "1/221",
        requiresLogin: true
    },
    {
        id: 5,
        title: "Market Making",
        content: "Make a market on the number of attendees in this room.",
        category: "Trading",
        difficulty: "Hard",
        requiresLogin: true
    },
    // Add more questions here...
];

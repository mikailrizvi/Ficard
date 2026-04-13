const fs = require('fs');
let data = JSON.parse(fs.readFileSync('src/data/topics.json', 'utf8'));
const probability = data.find(t => t.id === 'probability');

probability.subtopics[0].quiz = {
  question: 'If you flip a fair coin 3 times, what is the probability of getting exactly 3 heads?',
  options: ['1/3', '1/6', '1/8', '1/2'],
  answer: 2,
  explanation: 'Each flip is independent. 1/2 × 1/2 × 1/2 = 1/8. There are 8 total possible outcomes (HHH, HHT, HTH, etc.), and only 1 outcome is HHH.'
};
probability.subtopics[0].pythonSnippet = `import random

# Let's simulate flipping a coin 10,000 times
heads = 0
tails = 0

for _ in range(10000):
    flip = random.choice(["Heads", "Tails"])
    if flip == "Heads":
        heads += 1
    else:
        tails += 1

print("Total Heads:", heads)
print("Total Tails:", tails)
print("Probability of Heads:", heads / 10000)`;

probability.subtopics[1].quiz = {
  question: 'In a horse race with 8 horses, how many ways can the horses finish 1st, 2nd, and 3rd? (Does order matter?)',
  options: ['336', '56', '512', '24'],
  answer: 0,
  explanation: 'Order DEFINITELY matters here (1st is different than 3rd). This is a permutation. 8 × 7 × 6 = 336 ways.'
};
probability.subtopics[1].pythonSnippet = `from itertools import combinations
import math

# Let's calculate 5 choose 2 using factorial math
n = 5
r = 2
combinations_count = math.factorial(n) / (math.factorial(r) * math.factorial(n - r))
print("5 choose 2 (Math):", combinations_count)

# Or we can do it directly using itertools to list them!
letters = ["A", "B", "C", "D", "E"]
pairs = list(combinations(letters, 2))

print("\\nAll 10 possible pairs:")
for pair in pairs:
    print(pair)`;

probability.subtopics[2].quiz = {
  question: 'Two fair dice are rolled. Given that the sum is 8, what is the probability that both dice show a 4?',
  options: ['1/5', '1/36', '1/6', '2/5'],
  answer: 0,
  explanation: 'There are exactly 5 ways to roll an 8: (2,6), (6,2), (3,5), (5,3), (4,4). Since we know the sum is 8, our total outcomes shrink from 36 down to 5. Only 1 of those 5 outcomes is (4,4). So 1/5.'
};
probability.subtopics[2].pythonSnippet = `# Let's prove that P(King | Face Card) = 1/3

cards = []
# Create a standard deck: 1-10, J(11), Q(12), K(13) across 4 suits
for suit in ["Hearts", "Spades", "Clubs", "Diamonds"]:
    for val in range(1, 14):
        cards.append(val)

# Filter ONLY the face cards (our Given condition)
face_cards = [c for c in cards if c >= 11]

# Filter the face cards that are kings
kings = [c for c in face_cards if c == 13]

print("Total Face Cards:", len(face_cards))
print("Number of Kings:", len(kings))
print("P(King | Face Card) =", len(kings) / len(face_cards))`;

fs.writeFileSync('src/data/topics.json', JSON.stringify(data, null, 2));
console.log('Done!');

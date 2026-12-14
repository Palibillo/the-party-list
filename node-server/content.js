// All game content. Add your own lines anywhere; every list is picked from at random.
const { PROMPTS: zinger, FINAL: zingerFinal } = require('./prompts-zinger');

// Bluff Box: real but weird facts. a = the true answer that fills the blank.
const bluff = [
  { q: "Scotland's national animal is the ____.", a: 'unicorn' },
  { q: 'A group of flamingos is called a ____.', a: 'flamboyance' },
  { q: 'The first item ever sold on eBay was a broken ____.', a: 'laser pointer' },
  { q: 'Wombat poop is shaped like ____.', a: 'cubes' },
  { q: "In 1932 Australia's army fought a war against ____ and lost.", a: 'emus' },
  { q: 'Before video games, Nintendo started out making ____.', a: 'playing cards' },
  { q: 'The shortest war in history lasted about 38 minutes, between Britain and ____.', a: 'Zanzibar' },
  { q: 'Honey found in ancient Egyptian tombs was still ____.', a: 'edible' },
  { q: 'An octopus has ____ hearts.', a: 'three' },
  { q: "The dot over a lowercase 'i' is called a ____.", a: 'tittle' },
  { q: 'Bananas are slightly ____.', a: 'radioactive' },
  { q: "In Switzerland it's illegal to own just one ____, because they get lonely.", a: 'guinea pig' },
  { q: "Some of the ashes of the man who designed the Pringles can were buried in a ____.", a: 'Pringles can' },
  { q: 'Cleopatra lived closer in time to the Moon landing than to the building of the ____.', a: 'Great Pyramid' },
  { q: "Google's original name was ____.", a: 'BackRub' },
  { q: 'Mr. Potato Head was the first toy ever advertised on ____.', a: 'television' },
  { q: "The world's largest desert is ____.", a: 'Antarctica' },
  { q: 'The Eiffel Tower grows about 15 cm taller in the ____.', a: 'summer' },
  { q: 'In the 1830s, ketchup was sold as a ____.', a: 'medicine' },
  { q: 'On Venus, the Sun rises in the ____.', a: 'west' },
  { q: "Peanuts aren't nuts. They're ____.", a: 'legumes' },
  { q: 'The longest common English word without a, e, i, o or u is ____.', a: 'rhythms' },
  { q: 'Bubble wrap was originally invented to be ____.', a: 'wallpaper' },
  { q: 'Before it opened, the Burj Khalifa was going to be called Burj ____.', a: 'Dubai' },
  { q: "Kangaroos can't walk ____.", a: 'backwards' },
  { q: "When hot water freezes faster than cold water, it's called the ____ effect.", a: 'Mpemba' },
  { q: 'A sloth can hold its breath longer than a ____.', a: 'dolphin' },
  { q: 'Lobster was once so cheap in America it was fed to ____.', a: 'prisoners' },
  { q: 'There are more possible chess games than there are ____ in the observable universe.', a: 'atoms' },
  { q: "A blue whale's heart is about the size of a ____.", a: 'small car' },
];

// Doodle Decoy: things to draw
const doodle = [
  'A shark at a job interview', 'Grandma on a skateboard', 'A sad pizza', "The world's tallest sandwich", 'A camel in a hot tub',
  'A haunted toaster', 'A cat running for president', 'A dinosaur at the dentist', 'A cloud with a hangover', 'A banana in disguise',
  'An octopus doing homework', 'A penguin lost in the desert', 'A very angry cupcake', 'A robot falling in love', 'A snowman on vacation',
  'A falcon taking a selfie', 'A tree that hates autumn', 'A cactus giving a hug', "The moon's day off", 'A ghost doing laundry',
  'A potato superhero', 'A fish riding a bicycle', 'A shy volcano', 'A burger with abs', 'A mermaid stuck in traffic',
  'A sneaky broccoli', 'A sleepy dragon', 'A cow at a rock concert', 'A lazy superhero', 'Breakfast at the bottom of the sea',
  "A dog's first day at the office", 'An alien buying groceries', 'A wizard who lost his hat', 'A spoiled goldfish', 'An elevator full of bees',
  'A pirate afraid of water', 'A dancing lamp', 'A crab with a briefcase', 'A nervous parachute', 'A sandcastle with a juice moat',
];

// Sketchy Suspects: cartoon weapons and crime scenes
const weapons = [
  'a cursed rubber duck', 'a deadly baguette', 'an exploding birthday cake', 'a poisoned smoothie', 'a killer umbrella',
  'a booby-trapped sofa', 'a haunted selfie stick', 'a razor-sharp frisbee', 'a vengeful garden gnome', 'a runaway shopping cart',
  'a suspicious teapot', 'a spiky pillow', 'a boomerang that never misses', 'a banana peel trap', 'a loaded water balloon',
  'a sinister snow globe', 'a remote-controlled pigeon', 'a cursed karaoke microphone', 'a falling piano', 'a sneaky stapler',
  'a gigantic slipper', 'a trained attack hamster', 'a sharpened carrot', 'a camel with a grudge', 'a fake birthday present',
  'a laser-shooting shoe', 'a wobbly chandelier', 'a bowling ball on a string',
];
const scenes = [
  'was found face-down in the hotel pool', 'was discovered behind the vending machine', 'never made it out of the karaoke room',
  'was found in the buffet line', 'vanished from the rooftop party', 'was found tangled in the curtains', 'was last seen at the dessert table',
  'was found inside the photo booth', 'was discovered in the walk-in freezer', 'was found snoring on the dance floor, permanently',
];

// Most Likely: "Who is most likely ____?"
const likely = [
  'to become famous', 'to get lost in their own neighbourhood', 'to survive a zombie apocalypse', 'to forget their own birthday',
  'to cry at a cartoon', 'to adopt ten cats', 'to win a reality show', 'to fall asleep at a party', 'to become a millionaire',
  'to text the wrong person', 'to eat something off the floor', 'to start a podcast', 'to go viral for the wrong reason',
  'to show up two hours late', 'to cheat at a board game', 'to move to another country on a whim', 'to laugh at the worst moment',
  'to become a world leader', 'to spend all their money on snacks', 'to get kicked out of a museum', 'to marry a celebrity',
  'to lose their phone while holding it', 'to start a dance battle', 'to become a secret agent', 'to set off a fire alarm by accident',
  'to argue with a GPS', 'to keep a houseplant alive for ten years', 'to win the lottery and lose the ticket', 'to befriend a wild animal',
  'to climb Everest', 'to sleep through an earthquake', 'to write a bestselling book',
];

// Split Decision: players fill the blank
const split = [
  'You can fly anywhere you want, but ____.', 'You get one million dirhams, but ____.', 'You can speak every language, but ____.',
  'You never have to sleep again, but ____.', 'You can teleport, but ____.', 'You become the most famous person on Earth, but ____.',
  'You get free food for life, but ____.', 'You can read minds, but ____.', 'You get your dream car, but ____.',
  'You can live forever, but ____.', 'You can talk to animals, but ____.', 'You never get stuck in traffic again, but ____.',
  'You become a world-class athlete overnight, but ____.', 'You can pause time, but ____.', 'You get a private island, but ____.',
  'Your phone battery never dies, but ____.', 'You can eat anything without gaining weight, but ____.', 'You can redo any day of your life, but ____.',
  'You can turn invisible whenever you want, but ____.', 'You win every argument, but ____.', 'You get unlimited free travel, but ____.',
  'You can breathe underwater, but ____.', 'You become a genius, but ____.', 'Every song you sing becomes a hit, but ____.',
  'Your house cleans itself, but ____.',
];

// Quiz Quest: first option is the correct one (options get shuffled)
const quizMed = [
  { q: "Which planet has the shortest day?", o: ["Jupiter", "Earth", "Mars", "Mercury"] },
  { q: "What is the capital of Canada?", o: ["Ottawa", "Toronto", "Vancouver", "Montreal"] },
  { q: "What is the largest desert in the world?", o: ["Antarctica", "Sahara", "Arabian", "Gobi"] },
  { q: "Which blood type can be given to almost anyone?", o: ["O negative", "AB positive", "A negative", "B positive"] },
  { q: "In which year did the Berlin Wall fall?", o: ["1989", "1991", "1987", "1985"] },
  { q: "What is the longest bone in the human body?", o: ["Femur", "Tibia", "Humerus", "Spine"] },
  { q: "What is the chemical symbol for sodium?", o: ["Na", "So", "Sd", "Sn"] },
  { q: "Which organ makes insulin?", o: ["Pancreas", "Liver", "Kidney", "Stomach"] },
  { q: "Which is the only mammal that can truly fly?", o: ["Bat", "Flying squirrel", "Sugar glider", "Colugo"] },
  { q: "What is the capital of Turkey?", o: ["Ankara", "Istanbul", "Izmir", "Antalya"] },
  { q: "Which planet spins on its side?", o: ["Uranus", "Neptune", "Saturn", "Venus"] },
  { q: "Who painted 'The Starry Night'?", o: ["Vincent van Gogh", "Claude Monet", "Pablo Picasso", "Salvador Dalí"] },
  { q: "What is the square root of 144?", o: ["12", "14", "11", "16"] },
  { q: "In which year did the Titanic sink?", o: ["1912", "1905", "1921", "1898"] },
  { q: "Which gas makes up most of Earth's air?", o: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"] },
  { q: "How many sides does a dodecagon have?", o: ["12", "10", "14", "20"] },
  { q: "In which country is the ancient city of Petra?", o: ["Jordan", "Egypt", "Lebanon", "Syria"] },
  { q: "Which metal is liquid at room temperature?", o: ["Mercury", "Lead", "Tin", "Aluminium"] },
  { q: "Which country gave the Statue of Liberty to the USA?", o: ["France", "Britain", "Spain", "Italy"] },
  { q: "Which organ can grow back after part of it is removed?", o: ["Liver", "Heart", "Lungs", "Brain"] },
  { q: "What is the capital of New Zealand?", o: ["Wellington", "Auckland", "Christchurch", "Queenstown"] },
  { q: "How many players are on a volleyball team on the court?", o: ["6", "5", "7", "8"] },
  { q: "Which is the largest moon of Saturn?", o: ["Titan", "Europa", "Ganymede", "Io"] },
  { q: "Which city hosted the first modern Olympic Games in 1896?", o: ["Athens", "Paris", "London", "Rome"] },
  { q: "Which part of the plant makes most of its food?", o: ["Leaves", "Roots", "Stem", "Flowers"] },
];
const quizHard = [
  { q: "Which letter does not appear in any US state name?", o: ["Q", "Z", "X", "J"] },
  { q: "How many bones does a shark have?", o: ["0", "206", "120", "300"] },
  { q: "Which planet has the hottest surface?", o: ["Venus", "Mercury", "Mars", "Jupiter"] },
  { q: "What is the capital of Kazakhstan?", o: ["Astana", "Almaty", "Tashkent", "Bishkek"] },
  { q: "Which element has the chemical symbol W?", o: ["Tungsten", "Wolfium", "Tin", "Zinc"] },
  { q: "What is the smallest bone in the human body?", o: ["Stapes", "Hyoid", "Patella", "Coccyx"] },
  { q: "How many time zones does China officially use?", o: ["1", "3", "5", "4"] },
  { q: "Who was the first person to reach the South Pole?", o: ["Roald Amundsen", "Robert Scott", "Ernest Shackleton", "Edmund Hillary"] },
  { q: "Which country's flag is not a rectangle?", o: ["Nepal", "Bhutan", "Switzerland", "Qatar"] },
  { q: "Roughly how fast does sound travel in air?", o: ["343 m/s", "120 m/s", "1,000 m/s", "3,000 m/s"] },
  { q: "What is the most common element in the universe?", o: ["Hydrogen", "Helium", "Oxygen", "Carbon"] },
  { q: "Whose 'Last Theorem' was finally proved in 1994?", o: ["Fermat", "Euler", "Gauss", "Riemann"] },
  { q: "What does DNA stand for?", o: ["Deoxyribonucleic acid", "Dinitrogen acid", "Dual nucleic arrangement", "Deoxyribose nitrate"] },
  { q: "Which is the longest river in Asia?", o: ["Yangtze", "Mekong", "Ganges", "Yellow River"] },
  { q: "Which planet has a day longer than its year?", o: ["Venus", "Mercury", "Mars", "Neptune"] },
  { q: "Who wrote 'One Hundred Years of Solitude'?", o: ["Gabriel García Márquez", "Jorge Luis Borges", "Pablo Neruda", "Isabel Allende"] },
  { q: "What is absolute zero in Celsius?", o: ["−273.15 °C", "−100 °C", "−459.67 °C", "−173.15 °C"] },
  { q: "Which bird has the largest wingspan?", o: ["Wandering albatross", "Andean condor", "Bald eagle", "Marabou stork"] },
  { q: "In which year did the first iPhone come out?", o: ["2007", "2005", "2009", "2010"] },
  { q: "Which is the largest organ of the human body?", o: ["Skin", "Liver", "Brain", "Lungs"] },
  { q: "In which year did Constantinople fall to the Ottomans?", o: ["1453", "1492", "1389", "1517"] },
  { q: "Which country has the most pyramids?", o: ["Sudan", "Egypt", "Mexico", "Peru"] },
  { q: "How many hearts does an earthworm have?", o: ["5", "1", "3", "8"] },
];
const quiz = [
  { q: 'Which is the largest planet in our solar system?', o: ['Jupiter', 'Saturn', 'Neptune', 'Earth'] },
  { q: 'How many sides does a hexagon have?', o: ['6', '5', '7', '8'] },
  { q: 'What is the capital of Australia?', o: ['Canberra', 'Sydney', 'Melbourne', 'Perth'] },
  { q: 'What is the chemical symbol for gold?', o: ['Au', 'Ag', 'Gd', 'Go'] },
  { q: 'What is the fastest land animal?', o: ['Cheetah', 'Lion', 'Pronghorn', 'Greyhound'] },
  { q: 'What is the smallest prime number?', o: ['2', '1', '3', '0'] },
  { q: 'Who painted the Mona Lisa?', o: ['Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Vincent van Gogh'] },
  { q: 'Which is the longest river in Africa?', o: ['Nile', 'Congo', 'Niger', 'Zambezi'] },
  { q: 'How many players does a football (soccer) team have on the pitch?', o: ['11', '10', '9', '12'] },
  { q: 'What is the hardest natural substance?', o: ['Diamond', 'Quartz', 'Granite', 'Topaz'] },
  { q: 'In what year did humans first land on the Moon?', o: ['1969', '1965', '1972', '1959'] },
  { q: 'In which city is the Burj Khalifa?', o: ['Dubai', 'Abu Dhabi', 'Doha', 'Riyadh'] },
  { q: 'Which gas do plants absorb from the air?', o: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'] },
  { q: 'How many continents are there?', o: ['7', '5', '6', '8'] },
  { q: 'Which is the largest ocean?', o: ['Pacific', 'Atlantic', 'Indian', 'Arctic'] },
  { q: 'What is the currency of Japan?', o: ['Yen', 'Won', 'Yuan', 'Ringgit'] },
  { q: 'How many bones are in the adult human body?', o: ['206', '186', '226', '256'] },
  { q: 'At what temperature in Fahrenheit does water freeze?', o: ['32°F', '0°F', '100°F', '212°F'] },
  { q: 'Which planet is called the Red Planet?', o: ['Mars', 'Venus', 'Mercury', 'Jupiter'] },
  { q: 'Which country invented paper?', o: ['China', 'Egypt', 'Greece', 'India'] },
  { q: "Which animal is called the 'ship of the desert'?", o: ['Camel', 'Horse', 'Ostrich', 'Donkey'] },
  { q: 'What is the smallest country in the world by area?', o: ['Vatican City', 'Monaco', 'San Marino', 'Liechtenstein'] },
  { q: 'Which element has atomic number 1?', o: ['Hydrogen', 'Helium', 'Oxygen', 'Carbon'] },
  { q: "Who wrote 'Romeo and Juliet'?", o: ['William Shakespeare', 'Charles Dickens', 'Jane Austen', 'Homer'] },
  { q: 'Which language has the most native speakers?', o: ['Mandarin Chinese', 'English', 'Spanish', 'Hindi'] },
  { q: 'Roughly how fast does light travel?', o: ['300,000 km/s', '30,000 km/s', '3,000 km/s', '3,000,000 km/s'] },
  { q: 'Which is the largest emirate by area?', o: ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ras Al Khaimah'] },
  { q: 'Where is the deepest point in the ocean?', o: ['Mariana Trench', 'Puerto Rico Trench', 'Java Trench', 'Tonga Trench'] },
  { q: 'How many minutes are in a day?', o: ['1,440', '1,240', '1,640', '1,400'] },
  { q: 'Which vitamin does your skin make from sunlight?', o: ['Vitamin D', 'Vitamin C', 'Vitamin A', 'Vitamin B12'] },
  { q: 'Who came up with the theory of relativity?', o: ['Albert Einstein', 'Isaac Newton', 'Nikola Tesla', 'Stephen Hawking'] },
  { q: 'What is the main ingredient in hummus?', o: ['Chickpeas', 'Lentils', 'Fava beans', 'Peas'] },
  { q: 'Which country hosted the 2022 FIFA World Cup?', o: ['Qatar', 'Russia', 'Saudi Arabia', 'Brazil'] },
  { q: 'How many strings does a standard guitar have?', o: ['6', '4', '5', '7'] },
  { q: 'What is the largest mammal?', o: ['Blue whale', 'African elephant', 'Sperm whale', 'Giraffe'] },
  { q: 'Which planet has the most known moons?', o: ['Saturn', 'Jupiter', 'Uranus', 'Neptune'] },
  { q: 'How many hearts does an octopus have?', o: ['3', '1', '2', '8'] },
  { q: 'What do bees make?', o: ['Honey', 'Silk', 'Wax paper', 'Pollen tea'] },
];

// Dream Dictionary: invented words
const dream = [
  'Flumbersnatch', 'Gribbledorf', 'Snorkelpaw', 'Wibbleton', 'Crumplesnoot', 'Blorft', 'Zazzlewump', 'Quimbly', 'Fizzlegunk', 'Plontish',
  'Mubberwock', 'Snazzerpants', 'Grumbleflux', 'Yumbleberry', 'Drizzlefeather', 'Kerflonk', 'Snoozlewhip', 'Frumple', 'Glimbercake', 'Hoozlebat',
  'Bliffington', 'Wompus', 'Squibbletoe', 'Tranglewort', 'Nuffle', 'Jibberbang', 'Pomplenox', 'Grizzlewink', 'Splonch', 'Vorbleglass',
];

// Mind Meld: everyone tries to give the same answer
const meld = [
  'Name something you find in a fridge', 'Name a pizza topping', 'Name a superhero', 'Name a yellow fruit', 'Name something people do at the beach',
  'Name a country in Europe', 'Name an animal with stripes', 'Name a breakfast food', 'Name something you pack for a flight', 'Name a sport played with a ball',
  'Name a colour of the rainbow', 'Name a farm animal', 'Name something in a bathroom', 'Name a dessert', 'Name a car brand',
  'Name a planet', 'Name something cold', 'Name a musical instrument', 'Name a job with a uniform', 'Name a social media app',
  'Name a board game', 'Name a green vegetable', 'Name a day of the week', 'Name something you do before bed', 'Name a famous city',
  'Name something people are scared of', 'Name a type of shoe', 'Name a kitchen utensil', 'Name a sea creature', 'Name a fast food chain',
];

// Test bots use these
const botLines = [
  'A suspicious amount of cheese', "My uncle's left sock", 'Three raccoons in a trench coat', 'Absolutely nothing', 'Taxes',
  'A very confused pigeon', 'Glitter. So much glitter.', 'The moon, but smaller', "Grandma's secret recipe", 'The Wi-Fi password',
  'A tiny trumpet', 'Regret', 'Spaghetti', 'Socks with sandals', 'A haunted spoon', 'Pizza', 'A goat', 'Banana',
];

module.exports = { zinger, zingerFinal, bluff, doodle, weapons, scenes, likely, split, quiz, dream, meld, botLines, quizMed, quizHard };

// Close Call: guess the number (a = answer, lo/hi = slider range on phones)
module.exports.close = [
  { q: 'How tall is the Burj Khalifa, in metres?', a: 828, lo: 0, hi: 2000 },
  { q: 'How many keys are on a standard piano?', a: 88, lo: 0, hi: 200 },
  { q: 'In what year was the first iPhone released?', a: 2007, lo: 1980, hi: 2025 },
  { q: 'How many countries are in Africa?', a: 54, lo: 0, hi: 100 },
  { q: 'How many bones are in the adult human body?', a: 206, lo: 0, hi: 500 },
  { q: 'How many emirates make up the UAE?', a: 7, lo: 0, hi: 20 },
  { q: 'At sea level, water boils at how many °F?', a: 212, lo: 0, hi: 400 },
  { q: 'In what year was the UAE founded?', a: 1971, lo: 1900, hi: 2025 },
  { q: 'Roughly what percent of Earth\'s surface is covered by water?', a: 71, lo: 0, hi: 100 },
  { q: 'How many teeth does an adult usually have, wisdom teeth included?', a: 32, lo: 0, hi: 60 },
  { q: 'How many squares are on a chessboard?', a: 64, lo: 0, hi: 150 },
  { q: 'In what year did the Berlin Wall fall?', a: 1989, lo: 1900, hi: 2025 },
  { q: 'How many time zones does Russia have?', a: 11, lo: 0, hi: 24 },
  { q: 'How many kilometres long is a marathon, rounded?', a: 42, lo: 0, hi: 100 },
  { q: 'How many cards are in a standard deck, without jokers?', a: 52, lo: 0, hi: 100 },
  { q: 'How many minutes is a football match, without stoppage time?', a: 90, lo: 0, hi: 180 },
  { q: 'How many strings does a violin have?', a: 4, lo: 0, hi: 12 },
  { q: 'How many sides does a stop sign have?', a: 8, lo: 0, hi: 12 },
  { q: 'In what year did humans first land on the Moon?', a: 1969, lo: 1900, hi: 2025 },
  { q: 'How many players does a basketball team have on the court?', a: 5, lo: 0, hi: 15 },
];

// Odd One Out: [everyone's question, the odd one's question]
module.exports.odd = [
  ['Name something you\'d bring to the beach', 'Name something you\'d bring to a funeral'],
  ['How many hours do you sleep a night?', 'How many hours could you survive without your phone?'],
  ['Name a food you love', 'Name a food you hate'],
  ['What\'s the best age to get married?', 'What\'s the best age to retire?'],
  ['Name a famous singer', 'Name a famous chef'],
  ['How many cups of coffee is too many in a day?', 'How many pets is too many?'],
  ['Name a good place for a first date', 'Name a good place to hide from someone'],
  ['Name an animal you\'d want as a pet', 'Name an animal you\'d want to ride'],
  ['What\'s a good gift for your mum?', 'What\'s a good gift for your worst enemy?'],
  ['Name something sticky', 'Name something sweet'],
  ['How much would you pay for a concert ticket, in dirhams?', 'How much would you pay for a sandwich, in dirhams?'],
  ['Name a superpower you\'d want', 'Name a superpower that would be useless'],
  ['Name something you\'d find in a kitchen', 'Name something you\'d find in a garage'],
  ['Name a good excuse for being late', 'Name a good excuse to leave a party early'],
  ['Name a sport you\'d love to try', 'Name a sport you\'d hate to try'],
  ['Name a smell you love', 'Name a smell that wakes you up'],
  ['Name something people do at a wedding', 'Name something people do at the gym'],
  ['How many times a day do you check your phone?', 'How many push-ups can you do?'],
  ['Name a movie snack', 'Name a road-trip snack'],
  ['Name something cold', 'Name something white'],
];

// Acro Dash: categories for the letters
module.exports.acroCats = ['Excuses', 'Band names', 'Life advice', 'Things your grandma says', 'Movie titles', 'Startup ideas', 'Newspaper headlines', 'Text messages', 'Superhero names', 'Restaurant names', 'Famous last words', 'Wi-Fi names'];

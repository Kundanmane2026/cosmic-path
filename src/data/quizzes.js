// Each question: [prompt, [options], index of the right option, explanation].
// Path quizzes are keyed by science; level quizzes mix all seven sciences.
export const QUIZZES = {
  western: { questions: [
    ["Which house begins at your Ascendant?", ["The first house", "The fourth house", "The seventh house", "The tenth house"], 0, "The rising sign sets the 1st house cusp; the other houses follow from there."],
    ["An aspect of 180° between two planets is called:", ["A conjunction", "A trine", "An opposition", "A sextile"], 2, "An opposition is 180°: two planets facing each other, felt as tension that wants balancing."],
    ["Which house describes career and public standing?", ["The 2nd", "The 6th", "The 10th", "The 12th"], 2, "The 10th house sits at the top of the chart: career, reputation and public role."],
    ["Synastry means:", ["Reading one chart twice", "Comparing two people's charts", "Timing future events", "Drawing a chart without a birth time"], 1, "Synastry compares two charts to see how the two people meet each other."],
    ["The Saturn return happens at roughly age:", ["7", "18", "29", "45"], 2, "Saturn returns to its birth position around age 29, a classic turning point."],
    ["What does an orb describe?", ["How far an aspect is from exact", "How bright a planet is", "The size of a house", "The sign a planet rules"], 0, "The orb is the allowed distance from an exact aspect; a wider orb means a weaker link."],
  ] },
  vedic: { questions: [
    ["In Jyotish, the sign most often used to describe a person is:", ["The Sun sign", "The Moon sign (rashi)", "The Ascendant alone", "The sign of Mars"], 1, "Jyotish reads the Moon's rashi as the core of mind and personality."],
    ["How many nakshatras divide the zodiac?", ["12", "24", "27", "30"], 2, "Twenty-seven lunar mansions of 13°20' each."],
    ["The full Vimshottari dasha cycle lasts:", ["60 years", "90 years", "120 years", "144 years"], 2, "The nine planetary periods together span 120 years."],
    ["Rahu and Ketu are best described as:", ["Two extra physical planets", "The lunar nodes", "Fixed stars", "Signs of the mind"], 1, "They are the nodes where the Moon's path crosses the Sun's path, not physical bodies."],
    ["In the Vimshottari sequence, which period follows Ketu?", ["Sun", "Venus", "Mars", "Saturn"], 1, "The order runs Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury."],
    ["A yoga in Jyotish is:", ["A stretching practice", "A planetary combination with a specific result", "A type of gemstone", "A house division"], 1, "Yogas are combinations that promise particular strengths or difficulties."],
  ] },
  tarot: { questions: [
    ["Which suit speaks of feelings and relationships?", ["Wands", "Cups", "Swords", "Pentacles"], 1, "Cups carry emotion; wands will, swords mind, pentacles body and money."],
    ["How many cards are in a full tarot deck?", ["22", "56", "72", "78"], 3, "Twenty-two majors plus fifty-six minors."],
    ["Which court card usually means a message or a young learner?", ["Page", "Knight", "Queen", "King"], 0, "Pages bring news and the beginner's energy."],
    ["A past, present, future three-card reading is an example of:", ["A spread", "A reversal", "A significator", "A cut"], 0, "A spread is the fixed layout that gives each position its meaning."],
    ["The soundest way to read a reversed card is:", ["Always the opposite meaning", "Ignore it", "As blocked or inward energy, checked against the whole spread", "Shuffle again"], 2, "Reversals point to what is delayed, internal or resisted, not a fixed opposite."],
    ["Which major arcana card closes the journey?", ["The Tower", "The World", "Judgement", "The Fool"], 1, "The World ends the sequence with completion and return."],
  ] },
  numerology: { questions: [
    ["Your Life Path number comes from:", ["Your full birth date", "Your name letters", "Your birth hour", "Your house number"], 0, "Add and reduce the full date of birth to one digit or a master number."],
    ["Which are the master numbers?", ["1, 2, 3", "11, 22, 33", "7, 8, 9", "5, 10, 15"], 1, "11, 22 and 33 stay unreduced because of their extra intensity."],
    ["A personal year cycle runs for:", ["5 years", "7 years", "9 years", "12 years"], 2, "The personal year repeats every nine years, one year per number."],
    ["The Expression number is calculated from:", ["The birth date", "The letters of your full name", "Your nickname", "Your time of birth"], 1, "Each letter carries a number; the sum is then reduced."],
    ["Which number carries structure, discipline and building?", ["3", "4", "6", "9"], 1, "Four is the builder: order, method and foundations."],
    ["If a date sums to 11, you should:", ["Reduce it to 2", "Keep it as 11", "Add 1+1+1", "Round it to 10"], 1, "Master numbers stay whole; you can read 11 and 2 side by side."],
  ] },
  palmistry: { questions: [
    ["The three major lines of the palm are:", ["Fate, sun, mercury", "Heart, head, life", "Girdle, intuition, travel", "Venus, moon, mars"], 1, "Heart, head and life are the three lines every reader starts with."],
    ["The length of the life line mainly shows:", ["Exactly how long you will live", "Vitality and energy", "Number of children", "Career luck"], 1, "Life line length is a myth about lifespan; it speaks of energy and change."],
    ["The mount of Venus sits at the:", ["Base of the thumb", "Base of the little finger", "Centre of the palm", "Edge under the index finger"], 0, "Venus fills the base of the thumb: warmth, love and appetite for life."],
    ["The fate line climbs upward toward:", ["The index finger", "The middle finger", "The ring finger", "The little finger"], 1, "It rises toward Saturn, the middle finger: work, duty and direction."],
    ["A square palm with long fingers suggests:", ["An earth hand", "An air hand", "A fire hand", "A water hand"], 1, "Square palm plus long fingers is the air hand: thought and communication."],
    ["Timing on the palm is best done by:", ["Measuring lines with a ruler", "Following the flow of a line and cross-checking several lines", "Counting mounts", "Reading only the dominant hand"], 1, "Read a line's flow, then confirm with other lines and marks."],
  ] },
  crystals: { questions: [
    ["Rose quartz is traditionally used for:", ["Protection in travel", "Heart, love and gentleness", "Money and business", "Sleep and dreams"], 1, "Rose quartz resonates with the heart."],
    ["Which stone should never go into a water elixir?", ["Clear quartz", "Rose quartz", "Selenite", "Amethyst"], 2, "Selenite dissolves and softens in water."],
    ["A crystal grid is used to:", ["Store stones", "Focus an intention through a geometric layout", "Measure a stone's hardness", "Clean jewellery"], 1, "The geometry holds and amplifies the stated intention."],
    ["Which cleansing method suits most stones?", ["Long direct sunlight", "A salt water soak", "Moonlight or sound", "Boiling water"], 2, "Sunlight fades some colours, salt and heat damage many stones; moonlight and sound are gentle."],
    ["Black tourmaline is most associated with:", ["Grounding and protection", "Love", "Study", "Fertility"], 0, "It is a classic protective, grounding stone."],
    ["The safest rule when starting crystal work is:", ["Use as many stones as possible", "Combine stones without thought", "One clear intention and a stone you feel drawn to", "Only use large pieces"], 2, "Simple, single-intention work is easier to observe and learn from."],
  ] },
  vastu: { questions: [
    ["The Vastu Purusha Mandala is:", ["A prayer", "A grid mapping directions onto a plot", "A type of door", "A gemstone remedy"], 1, "It divides the plot into zones, each with a direction and a presiding force."],
    ["The north-east is ruled by:", ["Fire", "Water", "Earth", "Air"], 1, "Ishanya, the north-east, holds water: light, prayer and openness."],
    ["The south-east is the zone of:", ["Water", "Fire", "Air", "Space"], 1, "Agni, fire, rules the south-east: the kitchen and cooking."],
    ["The centre of a home (Brahmasthan) should be:", ["The heaviest room", "Open and clutter-free", "A bathroom", "A staircase"], 1, "The centre is left light and open so energy can move."],
    ["Which direction is linked to wealth and often holds the safe?", ["South-east", "South-west", "North", "West"], 2, "Kubera rules the north, the direction of wealth."],
    ["The best first step in a Vastu correction is:", ["Rebuild the house", "Read the plot, entrance and centre before changing anything", "Buy new furniture", "Repaint the walls"], 1, "Diagnose the fixed elements first; small corrections come after."],
  ] },
  "level-1": { level: 1, questions: [
    ["Which four elements organise the twelve zodiac signs?", ["Fire, Earth, Air, Water", "Sun, Moon, Mars, Venus", "Earth, Sky, Metal, Wood", "Fire, Water, Stone, Wind"], 0, "Each element holds three signs."],
    ["How many cards are in a full tarot deck?", ["52", "64", "78", "96"], 2, "22 Major Arcana plus 56 Minor Arcana."],
    ["Which tarot suit is about money, body and the material world?", ["Wands", "Cups", "Swords", "Pentacles"], 3, "Pentacles are the earth suit."],
    ["A life path calculation totals 11. What do you do?", ["Reduce it to 2", "Keep it as 11, a master number", "Add the birth year digits again", "Read it as 1"], 1, "11, 22 and 33 stay unreduced."],
    ["In Vastu, which direction is associated with water?", ["South-west", "North-east", "South-east", "West"], 1, "The north-east is kept light and open."],
  ] },
  "level-2": { level: 2, questions: [
    ["Which planet describes how you think, speak and learn?", ["Venus", "Mars", "Mercury", "Saturn"], 2, "Mercury is the function of mind and communication."],
    ["Which houses are the angular pillars of a chart?", ["2, 5, 8, 11", "3, 6, 9, 12", "1, 4, 7, 10", "1, 2, 3, 4"], 2, "Identity, roots, partnership, public life."],
    ["An empty house in a chart means what?", ["That area of life is blocked", "It is not where the main story is told", "The person has no experience there", "The chart is incomplete"], 1, "Read it by its sign and that sign's ruler."],
    ["Which card number begins the Major Arcana journey?", ["0, the Fool", "1, the Magician", "21, the World", "13, Death"], 0, "The Fool is 0, and the journey starts with a step."],
    ["A personal year 9 is best used for what?", ["Launching something new", "Endings and release", "Building structure", "Asking for a promotion"], 1, "The nine closes the cycle; launch in a 1 year."],
  ] },
  "level-3": { level: 3, questions: [
    ["What is the correct order for reading a whole chart?", ["Aspects, then houses, then signs", "Shape, then loud parts, then the question", "All planets in order, one by one", "Only the Sun sign and rising"], 1, "Story before detail, question before narration."],
    ["Why is your Vedic Sun sign often one sign earlier than your Western one?", ["Jyotish uses the sidereal zodiac", "Jyotish ignores the Sun", "Jyotish uses only the Moon", "Western astrology uses the wrong dates"], 0, "The two zodiacs are offset by about 24°."],
    ["In Jyotish, what is a nakshatra?", ["A house", "One of 27 lunar mansions", "A planetary period", "A remedy"], 1, "Each is 13°20' of the zodiac."],
    ["A short life line in palmistry means what?", ["A short life", "Nothing alarming; read its quality", "A serious illness", "A change of country"], 1, "Quality, curve and clarity matter, not length."],
    ["What makes three separate cards into one reading?", ["Saying all three keywords", "Connecting them into a single sentence", "Using a Major card", "Drawing a fourth card"], 1, "The story is the reading."],
  ] },
  "level-4": { level: 4, questions: [
    ["What are Rahu and Ketu?", ["Two more planets", "The nodes where the paths cross", "Fixed stars", "The ascendant and midheaven"], 1, "They are points, not physical planets."],
    ["What is the honest first remedy for a difficult planet?", ["An expensive gemstone", "Charity, mantra and discipline", "Removing a ring", "Changing the name"], 1, "Gemstones are the last step, never the first."],
    ["A strong Jupiter mount with a weak head line suggests what?", ["Ambition without planning", "Great wealth", "No ambition", "Strong intuition"], 0, "Read mounts and lines together."],
    ["Which direction does Vastu treat as the water and clarity corner?", ["South-east", "South-west", "North-east", "West"], 2, "Keep it light, open and uncluttered."],
    ["A client asks you to sell them a stone as a cure. What do you do?", ["Sell it, they asked", "Say what the stone supports and refuse the cure claim", "Recommend three stones", "Refer them to a doctor and end the session"], 1, "Never sell a crystal as medical treatment."],
  ] },
  "level-5": { level: 5, questions: [
    ["What is synthesis in a chart reading?", ["Listing every placement", "Returning the few sentences the person can carry home", "Reading transits only", "Calculating dashas only"], 1, "Synthesis is subtraction, not addition."],
    ["How should you give timing in Jyotish?", ["An exact date", "A range with a condition, through dashas and transits", "Only after payment", "Never"], 1, "Never give a date without a range and a condition."],
    ["Which of these is a hard rule for client readings?", ["Always predict an outcome", "No medical, legal or financial advice", "Read the future for free", "Only read for friends"], 1, "Refer out instead."],
    ["Which number suits commerce in business numerology?", ["3", "4", "7", "8"], 3, "8 suits commerce, 4 operations, 3 marketing."],
    ["What should a healing session end with?", ["A stone to buy", "Something the client does themselves", "A prediction", "A longer session booking"], 1, "Leave the client active, not passive."],
  ] },
};

export const LEVEL_QUIZ_IDS = ["level-1", "level-2", "level-3", "level-4", "level-5"];

// Same pass marks as before: two thirds on a path quiz, four in five on a level quiz.
export const passMark = (quiz) => Math.ceil(quiz.questions.length * (quiz.level ? 0.8 : 0.66));

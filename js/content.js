/* ============================================================
   content.js
   Everything a parent reads lives here. Edit this file each week;
   you should rarely need to touch app.js.
   ============================================================ */

/* Contact email, shown as a link in the footer and on Our Class. */
const CONTACT = "jeffery.graham@digitalpioneersacademy.org";

/* Which Course Map stop gets the "We are here" marker. */
const CURRENT_UNIT_ID = "u10";

/* ------------------------------------------------------------
   NEWSLETTER ISSUES
   To publish a new week: copy the newest { ... } block, paste it
   at the TOP of this list, and change the text. Newest first.
   summary: one sentence, shown first. Parents who read nothing
            else should still know what the week is about.
   Text can use `code`, **bold**, and [links](#guides).
   ------------------------------------------------------------ */
const ISSUES = [
  {
    id: "2026-12-07",
    label: "Dec 7 to 11",
    title: "Every character has an address",
    summary: "A new unit starts: strings. Scholars learn that every character in a piece of text has a numbered address, and use those numbers to pull out exactly the letters they want.",
    lede: "The unit opens with a question scholars can't answer yet: could you print someone's initials from their full name? Not today. First they have to learn how Python keeps track of text, and the answer is that it numbers every single character. That question stays on the board overnight, and the next day they get to answer it.",
    note: "Python counts from zero, so the first letter of a word lives at 0, not 1. The last letter lives at -1. Both of those feel wrong at first. By the end of the week they won't.",
    topics: [
      ["Indexing", "Picking one character out of a string by its number. `name[0]` is the first character, and negative numbers count from the back, so `name[-1]` is the last."],
      ["Your own name", "Scholars write their full name one letter per box, number it from both ends, and find the index of the first letter of their last name. The space counts as a character, and it's the thing most people forget."],
      ["IndexError", "What Python says when you ask for a character that isn't there. The highest index is always one less than the length, so a 20-character string tops out at 19."],
      ["Unit tests", "A program that passes every test it was given can still be wrong. Scholars see an initials program that works on one name and breaks on the next, which is why we test with more than one input."]
    ],
    word: {
      term: "Index",
      def: "The number that marks a character's position in a string, starting at 0.",
      extra: "In `\"hi there!\"` the h is at 0 and the space is at 2. The last character, the exclamation point, is at 8 and also at -1. Same character, two addresses."
    },
    home: [
      ["Number your name", "Write your full name on paper, one letter per box, and number the boxes starting at 0. Ask your scholar what number your last name starts on. Remember the space."],
      ["Two addresses", "Every character has a positive number and a negative one. Ask your scholar for both addresses of the last letter of your first name."],
      ["Try a second name", "Ask your scholar to test their program on a different name than their own. A program that only works for one name isn't finished."],
      ["Ask about the space", "Is the space between a first and last name a character? Ask your scholar what index it sits on in your name."]
    ],
    upcoming: [
      ["Next up", "Slicing: grabbing a whole chunk of a string at once, like a last name, instead of one letter at a time. A quiz closes out the unit."]
    ]
  },
  {
    id: "2026-11-30",
    label: "Nov 30 to Dec 4",
    title: "Programs that don't crash",
    summary: "Scholars learn how to make a program survive bad input instead of crashing, then wrap up Unit 9 with a quiz on functions and exceptions.",
    lede: "Type your age into a program that expects a number, and type \"hi\" instead. Crash. This week scholars learn how real programs deal with that: they expect people to type the wrong thing, and they have a plan for it. The tool is called an exception, and it's the last big idea in Unit 9 before the quiz.",
    note: "Scholars start the week by breaking two programs on purpose, then sort the crashes into groups. Spotting what the crashing inputs have in common is the skill the whole lesson rests on.",
    topics: [
      ["Exceptions", "What Python does when something goes wrong while a program runs. Typing `hi` where a number is expected, or dividing by zero, each raise an exception with its own name, like `ValueError` and `ZeroDivisionError`."],
      ["try and except", "A way to say \"try this risky line, and if it fails, do this instead.\" The program keeps running and shows a friendly message instead of a wall of red error text."],
      ["The retry loop", "Combining a loop with `try` and `except` so the program keeps asking until the user gives a good answer. Scholars saw the same idea in the Password Authenticator."],
      ["Unit 9 quiz", "A 15 question multiple choice quiz on functions, parameters, return values, and exceptions. Scholars take it on their own."]
    ],
    word: {
      term: "Exception",
      def: "An error that happens while a program is running, which the program can be written to catch and handle.",
      extra: "Not every bad input is an exception. If someone types -5 for their age, Python has no problem with it. That one needs an `if` statement. Exceptions handle errors; `if` handles rules."
    },
    home: [
      ["Ask about the crash", "Ask your scholar what happens if you type letters where a program wants a number, and what they can do about it. If they can explain `try` and `except` in their own words, they have it."],
      ["Find the two kinds of bad answer", "Pick a form you fill out, like a phone number box. Typing \"banana\" is one kind of wrong. Typing a phone number with too many digits is another. Ask which one a program would catch with an exception and which one needs a rule."],
      ["Quiz prep without a computer", "Have your scholar write one function from memory on paper: a name, a parameter, and a return value. Then ask what each part does. The [Unit 9 study guide](#guides) has ten practice questions with answers."],
      ["Read the error out loud", "When something breaks, the error message names the problem. Our norm is Debug First: read it, find the line, then fix that line. Ask \"what did it say?\" before anything else."]
    ],
    upcoming: [
      ["End of this week", "Unit 9 quiz on functions and exceptions. The [Course Map](#map) shows where we go next."]
    ]
  },
  {
    id: "2026-11-23",
    label: "Nov 23 to 27",
    title: "Handing a value back",
    summary: "Scholars finish variable scope, then learn return values: the difference between a function that shows an answer and one that hands it back.",
    lede: "Here's a puzzle scholars solved this week. A function does its job, the screen stays blank, and nobody can say where the answer went. The answer is that the function printed nothing and returned nothing, so the 10 it calculated just vanished. Printing shows a number to a person. Returning hands it to the program.",
    note: "One class this week was a short 40-minute period. We trimmed to the ideas that matter most and moved the last exercises to next week.",
    topics: [
      ["Variable shadowing", "What happens when a function makes its own variable with the same name as one outside it. Python keeps two separate variables, so the outside one never changes."],
      ["Return values", "A function can hand a value back to whoever called it. Scholars compare `print` and `return` side by side and see that only a returned value can be stored, added to, or used again."],
      ["None", "What Python gives you when a function prints something but returns nothing. Scholars hit it on purpose so they recognize it later."],
      ["Functions calling functions", "Putting one function inside another, like `times_three(add_two(5))`. Order matters: that gives 21, but `add_two(times_three(5))` gives 17."]
    ],
    word: {
      term: "Return value",
      def: "The answer a function hands back to the code that called it.",
      extra: "Think of a vending machine. A price on its screen is a print. The snack that drops into your hand is a return. Only the snack is something you can use."
    },
    home: [
      ["Print or return?", "Ask your scholar to explain the difference using a vending machine, a cashier, or anything else with a screen and a thing you walk away with. Two sentences is plenty."],
      ["Order matters", "Put on socks, then shoes. Now try shoes, then socks. Ask how that connects to `times_three(add_two(5))` versus `add_two(times_three(5))`."],
      ["Ask where the 10 went", "If a function works out an answer and never prints or returns it, where does the answer go? Your scholar has seen this one live."],
      ["Guess a temperature", "Ask your scholar what 212 degrees Fahrenheit is in Celsius, then 32. They'll write that converter in code very soon, and they'll test it with exactly those numbers."]
    ],
    upcoming: [
      ["Next week", "Exceptions: making a program survive bad input, then the Unit 9 quiz."]
    ]
  },
  {
    id: "2026-11-16",
    label: "Nov 16 to 20",
    title: "Write it once, use it again",
    summary: "Scholars finish the Password Authenticator, then spend the week on functions: how to write them, how to hand them information, and where variables live.",
    lede: "Scholars built a program that locks you out after three wrong passwords, then tested each other's. The sneaky bug is one extra attempt: a program that allows four tries when the rule says three. The only way to catch it is to try the right password on the very last allowed attempt. After that, the class moved to functions, which are how programmers stop writing the same code twice.",
    note: "Functions aren't new to your scholar. In August they taught Karel to turn right by defining `turn_right`. Python functions work the same way, and that connection did a lot of the teaching this week.",
    topics: [
      ["Functions", "Naming a set of instructions with `def` and running it by calling it. Python has to read the definition before the call, or it says the name doesn't exist."],
      ["Parameters", "Handing a function information so one function can do the work of two. Scholars rewrote two nearly identical greeting functions into one that takes a `style`."],
      ["Default values", "Giving a parameter a starting value so the function still works when nobody fills it in."],
      ["Scope", "Where a variable can be seen. A variable made inside a function stays inside it. Reading an outside variable from inside works. Changing it is where things get complicated."]
    ],
    word: {
      term: "Scope",
      def: "The part of a program where a variable can be seen and used.",
      extra: "A variable made inside a function is like a note passed in a classroom. It exists while the function runs, and once the function ends, it's gone."
    },
    home: [
      ["Turn a chore into a function", "Pick one, like making a sandwich. Ask your scholar what the function would be called and what information it needs handed in (bread? filling?). That's a name and its parameters."],
      ["Recipe versus cooking", "Writing a recipe doesn't make dinner. A function works the same way: defining it is the recipe, calling it is cooking. Ask which one happens first."],
      ["Spot the repeat", "When your scholar says they wrote the same thing twice, ask how one function could replace both. That's the question the whole week was built on."],
      ["Ask about the off-by-one", "Three attempts allowed, but the program gives four. Ask your scholar how they tested to make sure theirs stopped at exactly three."]
    ],
    upcoming: [
      ["Next week", "Return values: how a function hands an answer back to the program."]
    ]
  },
  {
    id: "2026-11-09",
    label: "Nov 9 to 13",
    title: "Loops inside loops",
    summary: "Scholars nest loops inside loops, take the Unit 7 quiz, build star patterns from scratch, and start the Password Authenticator.",
    lede: "Four loops, each running four more loops inside it. How many times does the inner code run? Scholars wrote a number down before anyone spoke, and the most common answer was 8. The real answer is 16. Adding feels natural; multiplying is what nested loops do.",
    note: "After the Unit 7 quiz, scholars got a programming task with no teacher explanation, so every step shows exactly what the output should look like. They check their own work by comparing pictures.",
    topics: [
      ["Nested loops", "A loop inside another loop. Every time the outer loop moves one step, the inner loop runs all the way through."],
      ["Rolling dice", "Two dice make 36 combinations. Scholars find that `range(6)` gives a die face of zero, which is why a six-sided die needs `range(1, 7)`."],
      ["Unit 7 quiz and Star Chart", "The quiz covers while loops, for loops, and break and continue. Afterward scholars print stars: one row of eight, a rectangle, then a triangle growing from one star to five."],
      ["Password Authenticator", "A program that checks a password and locks you out after three wrong tries. Scholars plan it on paper first, then build it."]
    ],
    word: {
      term: "Nested loop",
      def: "A loop inside another loop.",
      extra: "Picture a clock. The seconds hand runs a full lap of 60 every time the minute hand ticks once. Inner loop, outer loop."
    },
    home: [
      ["Multiply, don't add", "Four shelves with four books on each. Ask how many books, then ask why a nested loop would count it the same way."],
      ["Draw a triangle", "On paper, ask your scholar to draw rows of 1, 2, 3, 4, and 5 stars. They'll say the pattern out loud before they code it."],
      ["How many outcomes?", "Two dice, six sides each. Ask how many combinations are possible. The answer is 36, and it's the same multiplication."],
      ["Ask about the lockout", "Three tries, then locked out. Ask how the program keeps count of attempts and where that counter has to start."]
    ],
    upcoming: [
      ["Next week", "Scholars finish the Password Authenticator and start learning functions."]
    ]
  },
  {
    id: "2026-11-02",
    label: "Nov 2 to 6",
    title: "Counting, adding up, and knowing when to stop",
    summary: "Scholars finish while loops, learn for loops and `range`, and use `break` and `continue` to control a loop from the inside.",
    lede: "A while loop repeats until something changes. A for loop repeats a set number of times. This week scholars learned to pick the right one, then learned how to count, add up a running total, and step out of a loop early.",
    note: "Our first for loop class ran short, so we spent the extra time on the idea that trips everyone up: the last number in a `range` never prints.",
    topics: [
      ["For loops and range", "`range(5, 21, 5)` gives 5, 10, 15, 20. The stop number (21) never prints, and counting down needs a third number: `range(100, 49, -2)`."],
      ["Running totals", "Create a total before the loop, add to it inside the loop, use it after. Scholars already did this in the Quiz Game score, they just didn't have a name for it."],
      ["Break and continue", "`break` ends the loop. `continue` skips the rest of this one pass and keeps going. A good rule: \"stop\" means break, \"skip\" means continue."],
      ["Higher/Lower", "A number-guessing game that says Too high or Too low. The tricky part is the order of the checks, so a first-try win doesn't print the wrong message first."]
    ],
    word: {
      term: "Accumulator",
      def: "A variable that collects a total as a loop runs.",
      extra: "The score in the Quiz Game was an accumulator before we had a word for it. It starts at zero before the loop, gets added to inside it, and is used after."
    },
    home: [
      ["Count by fives", "Ask your scholar to count from 5 to 100 by fives, then ask what start, stop, and step they'd give `range`. Does the stop number get said out loud?"],
      ["Add it up as you go", "Next time you're at the store, keep a running total of the cart. Ask where the total starts and when it gets used."],
      ["Break or continue?", "\"Stop searching once you find your keys.\" \"Skip the rooms you've already cleaned.\" Ask which one is break and which is continue."],
      ["Why 101?", "To print 10 through 100 by tens, scholars write `range(10, 101, 10)`. Ask them why the stop is 101 and not 100. They'll know."]
    ],
    upcoming: [
      ["Next week", "Nested loops, and the Unit 7 quiz."]
    ]
  },
  {
    id: "2026-10-26",
    label: "Oct 26 to 30",
    title: "The quiz game and loops that never end",
    summary: "Scholars build a quiz game with a running score, then start while loops, which repeat code until something changes.",
    lede: "The week opened with a trivia round. One question asked scholars to type a word instead of picking a letter, and the room produced \"cheetah,\" \"Cheetah,\" \"a cheetah,\" and \"cheeta.\" A person counts all of them right. Would a computer? That moment set up the whole Quiz Game project.",
    note: "Every scholar can earn full credit on the Quiz Game. They choose a ready-made set of questions, change one, or write their own. The scaffolding isn't the easy path, it's a legitimate path.",
    topics: [
      ["Quiz Game", "A multiple-choice quiz scholars design and code. It keeps a running score, accepts two forms of at least one answer, and reports the final score as a rounded percentage."],
      ["The score variable", "A score has to start at zero before the first question. Put that line in the wrong place and the score resets or never adds up. It's the bug this project produces most."],
      ["While loops", "Repeating code for as long as something is true. Scholars wrote a countdown three ways: from 5, from 20, and from a number the user types."],
      ["Infinite loops", "Every while loop needs a start, a condition, and a change inside the body. Leave out the change and the loop never stops."]
    ],
    word: {
      term: "Infinite loop",
      def: "A loop that never stops because nothing inside it ever makes the condition false.",
      extra: "It isn't a crash. Scholars press the stop button, look at the last line in the loop, and ask whether that line moves the variable toward False."
    },
    home: [
      ["Be the quiz game", "Have your scholar quiz you with three questions and keep score. Then ask what they had to keep track of. The answer is the score variable."],
      ["Say it like a loop", "\"While there are dishes in the sink, wash one.\" Ask your scholar to make up their own. If they can, they get it."],
      ["The three things", "Try a countdown: start at 5, keep going while the number is above 0, subtract 1 each time. Ask which part is the start, which is the condition, and which is the change."],
      ["Ask about the stop button", "If a program runs forever, the site didn't break. Ask your scholar what they check first."]
    ],
    upcoming: [
      ["Next week", "For loops, counting, and breaking out of a loop early."]
    ]
  },
  {
    id: "2026-10-19",
    label: "Oct 19 to 23",
    title: "And, or, not",
    summary: "Scholars combine conditions with `and`, `or`, and `not`, learn why decimals in Python can be slightly off, and take the Unit 5 quiz.",
    lede: "Is a number equal to itself? That sounds like a trick question, and this week it nearly was. Scholars predicted whether two numbers that look the same are equal. Python said no. Computers store decimals in a way that leaves tiny hidden differences, and that's why programmers round before they compare.",
    note: "Python has no `!` for \"not.\" It uses the word `not`. CodeHS's own lesson plan gets this wrong, so we flagged it in class before anyone had to find out the hard way.",
    topics: [
      ["Logical operators", "Combining conditions. `and` needs both sides true. `or` needs at least one. `not` flips the answer. Scholars picked the right one for real decisions, like who gets a key to the classroom."],
      ["Floats and rounding", "A float is a number with a decimal. Python can't always store one exactly, so `round()` lets scholars compare two numbers on the digits that matter."],
      ["Unit 5 quiz", "Fifteen multiple choice questions where scholars read code and predict what it prints."],
      ["Field Trip Desk", "After the quiz, scholars build a program from scratch that decides who can go on a field trip and whether they've paid, using everything from the unit."]
    ],
    word: {
      term: "Float",
      def: "A number with a decimal part.",
      extra: "In Python, 100 divided by 3 comes out as 33.333333333333336. The 6 on the end is leftover rounding from how the computer stores the number, which is why `round()` exists."
    },
    home: [
      ["And or or?", "A club is open to 9th graders or 10th graders. Ask your scholar why that can't be `and`. Nobody is in both grades at once, so an `and` would never be true."],
      ["Split the bill", "Three students share a $100 trip. Ask what each one owes and what happens to the last penny. That's the same problem the Field Trip Desk had to solve."],
      ["Trace it by hand", "Quiz questions ask scholars to predict output. Have them read a few lines of code on paper and say what it prints before they run it."],
      ["Ask about the exclamation point", "Why doesn't Python use `!` for not? It's a quick way to hear whether your scholar knows the rule."]
    ],
    upcoming: [
      ["Next week", "Quiz Game: scholars build a trivia game with a running score."]
    ]
  },
  {
    id: "2026-10-12",
    label: "Oct 12 to 16",
    title: "True or false",
    summary: "Mad Libs wraps up, and scholars start teaching programs to make decisions, beginning with True and False.",
    lede: "When scholars passed their Mad Libs programs around, they learned something every software designer learns: the person using it gets no hints. A classmate who can't work out what to type isn't wrong, the program's prompts are. This week the focus shifts to decisions, the way a program chooses what to do next.",
    note: "Parent-Teacher Conferences are Wednesday and Thursday afternoon. If you can't make it, the email on the Our Class page works any time.",
    topics: [
      ["Booleans", "A value that is only ever True or False. Scholars stood up for yes and sat down for no, and counted the room in seconds because there were only two answers. That's why Python has exactly two boolean values."],
      ["Naming for meaning", "Boolean names should sound like yes or no questions: `is_raining` and `have_pet`, not `weather` or `pet`."],
      ["If statements", "Code that only runs when something is true, with `elif` and `else` for the other paths."],
      ["Comparison operators", "Asking questions with code: is this bigger, smaller, or the same? Scholars learn that `==` asks a question while `=` stores a value."]
    ],
    word: {
      term: "Boolean",
      def: "A value that is only ever True or False.",
      extra: "The capital letter matters. Typing `true` gives a NameError, because Python goes looking for a variable called true and can't find one."
    },
    home: [
      ["Yes or no?", "Ask your scholar three yes-or-no questions about your day. Then ask for one that can't be answered with yes or no. Why does a program need the first kind?"],
      ["Name it like a question", "Is `is_raining` a better name than `weather`? Ask why. The answer is that it can only be True or False."],
      ["Quotes change everything", "`has_pet = \"True\"` runs without an error, and it's still wrong. Ask your scholar what the quotes did."],
      ["Read the error", "A missing capital letter stops the whole program. Our norm is Debug First: read the error, find the line, then fix that line."]
    ],
    upcoming: [
      ["Oct 14 and 15", "Parent-Teacher Conferences (afternoon)"],
      ["Next week", "Combining conditions with and, or, and not."]
    ]
  },
  {
    id: "2026-10-05",
    label: "Oct 5 to 9",
    title: "Math, strings, and why there are so many languages",
    summary: "Scholars finish the Python basics, learn how computers read different programming languages, and start Mad Libs.",
    lede: "Last week scholars stored information and asked the user questions. This week the toolkit gets bigger: doing math in code, gluing pieces of text together, and stepping back to ask why Python isn't the only programming language. Then Thursday they start building a word game from scratch.",
    note: "The first Mad Libs day was rocky, and it taught us something. Writing a story with blanks already in it is hard. Writing a normal sentence and then crossing out the fun words is easy. We reset with that move, and it worked.",
    topics: [
      ["Math operators", "Letting Python do arithmetic, following the same order of operations scholars know from math class."],
      ["String operators", "Joining text with `+`. The catch: Python won't glue a number to a word unless it's converted first, with `str()`."],
      ["Programming languages", "Python is interpreted, which means it reads and runs code one line at a time. Languages like Java are compiled, which means they're translated whole before they run. Neither one is simply better."],
      ["Mad Libs", "A fill-in-the-blank story game. The program asks the user for words, then drops them into a story. The first rule: the user answers blind, so the prompts have to explain themselves."]
    ],
    word: {
      term: "Interpreter",
      def: "The program that reads your code and runs it one line at a time.",
      extra: "A compiled language is like translating a whole book before anyone reads it. An interpreter is like translating a conversation as it happens."
    },
    home: [
      ["Compiled or interpreted?", "Ask your scholar to explain the difference using a translated book versus a live translator. Faster to run and faster to write are two different things, and they should be able to tell you which is which."],
      ["Play Mad Libs the old way", "Ask for a noun, a verb, and an adjective without showing the story. Then ask what their program has to keep track of."],
      ["The quote trap", "Ask why `\"I am \" + 15` breaks but `\"I am \" + str(15)` works. It's the most common error of the week."],
      ["Which language is best?", "Ask them. The right answer in our class is \"it depends on the job.\""]
    ],
    upcoming: [
      ["Oct 14 and 15", "Parent-Teacher Conferences (afternoon)"],
      ["Next week", "Scholars finish Mad Libs and start making programs choose between options."]
    ]
  },
  {
    id: "2026-09-28",
    label: "Sept 28 to Oct 2",
    title: "Hello, world",
    summary: "Karel is done. This week scholars write real Python: printing text on the screen, storing information in variables, and asking the user a question.",
    lede: "For six weeks your scholar programmed Karel, a robot on a grid, by picking from a short list of commands. That's over. This week they open a blank screen and write Python, the same language used at NASA, Netflix, and most of the machine learning work happening right now. The first program every programmer writes prints two words: Hello, world.",
    note: "This is the week typos start to matter. One missing quotation mark and the whole program refuses to run. That's not your scholar failing, that's the job. Reading the error and finding the line is the skill.",
    topics: [
      ["Printing", "Getting the computer to display a message. `print(\"Hello, world!\")` is program number one. By the end of day two, scholars write their name down the screen one letter per line."],
      ["Variables and types", "Storing information so the program can use it later. Scholars learn that Python cares what kind of information it is: text (`str`), whole numbers (`int`), or decimals (`float`)."],
      ["Naming things", "Real rules, not suggestions. Variable names use lowercase and underscores, can't start with a number, and should say what they hold. `days_left` beats `d`."],
      ["User input", "Programs that ask a question and use the answer. There's a catch scholars hit immediately: everything the user types comes back as text, even when they type a number."]
    ],
    word: {
      term: "Variable",
      def: "A labeled box that holds one piece of information so a program can use it later.",
      extra: "Every variable has three parts: a name, a type, and a value. In `age = 14`, the name is age, the type is whole number, and the value is 14."
    },
    home: [
      ["Ask for a program with your name in it", "Three lines of Python can ask for a name and greet the person. Your scholar can write that this week. Ask them to run it and type your name in."],
      ["Try the trap on purpose", "Ask your scholar this: if someone types 14 when the program asks their age, why can't the program just add 1 to it? The answer (the computer sees \"14\" as text, not a number) is the biggest idea of the week."],
      ["Let the error message do the teaching", "A missing quote or parenthesis stops everything. Our norm is Debug First: read the error, find the line number, fix that line. Ask \"what line did it say?\" instead of looking at the code yourself."],
      ["Practice is easier now", "Karel needed the grid puzzles. Python doesn't. Fifteen minutes on codehs.com with the login from class, and your scholar can write whatever they want: a joke, a countdown, a program that roasts their little brother."]
    ],
    upcoming: [
      ["Mid-October", "Scholars build Mad Libs, a fill-in-the-blank word game, entirely from scratch."],
      ["Oct 14 and 15", "Parent-Teacher Conferences (afternoon)"]
    ]
  },
  {
    id: "2026-09-21",
    label: "Sept 21 to 25",
    title: "The last week with Karel",
    summary: "Karel's last week: painting with code, the hardest puzzles of the unit, and the Unit 2 quiz at the end of the week.",
    lede: "Six weeks ago your scholar met a robot that couldn't even turn right. Since then they've taught it to repeat itself, make decisions, clean up a whole grid on its own, and tell them when something's broken. This week the unit ends, and it ends hard: the toughest puzzles of the year and a quiz on everything since August.",
    note: "Karel goes out in color. Scholars unlock Ultra Karel, a version that can paint the squares of its world.",
    topics: [
      ["Ultra Karel", "The same robot with one new power: it can paint. Scholars write programs that fill the grid with patterns, including a full checkerboard."],
      ["Parameters", "Handing a command extra information. Instead of writing a separate command for every color, scholars write `paint(red)` or `paint(blue)` and one command covers them all."],
      ["Karel Challenges", "The hardest puzzles in the unit. Scholars pull together everything from the last six weeks, and almost nobody solves these on the first try."],
      ["Unit 2 quiz", "A quiz on the whole Karel unit: loops, if statements, functions, and debugging. Expect it toward the end of the week."]
    ],
    word: {
      term: "Parameter",
      def: "Extra information you hand a command so it knows exactly what to do.",
      extra: "Think of \"text Grandma\" versus \"text Dad.\" Same action, different detail. In code that detail goes inside the parentheses, like `paint(red)`."
    },
    home: [
      ["Ask to see the checkerboard", "Scholars write a program that paints an entire checkerboard, square by square. It's the best-looking thing they've built all year. Ask them to run it for you."],
      ["Let them stay stuck", "The challenge puzzles are supposed to be hard. Struggling for twenty minutes and then getting it is the whole point. If your scholar says a problem is impossible, ask what they've already tried instead of jumping in to help."],
      ["Plan it out loud first", "Before scholars write code, they write the plan in plain English. That habit works on an essay or a Saturday chore list too. Pick something this week and have them talk you through the plan before they start."],
      ["Prep for the quiz the right way", "The [Unit 2 study guide](#guides) has ten practice questions with answers. Have your scholar do them with a pencil, then go back into CodeHS and redo one exercise that gave them trouble."]
    ],
    upcoming: [
      ["Week of Sept 28", "Karel is done. Scholars start writing Python, the same language used at NASA and Netflix."],
      ["Oct 14 and 15", "Parent-Teacher Conferences (afternoon)"]
    ]
  },
  {
    id: "2026-09-14",
    label: "Sept 14 to 18",
    title: "Loops, bugs, and thinking like a programmer",
    summary: "Scholars learned while loops, how to pick the right tool for a problem, how to hunt down bugs, and what an algorithm is.",
    lede: "Scholars are finishing Unit 2, where they program Karel, a robot who lives on a grid and only knows a few commands. Karel can't even turn right. Scholars taught it by turning left three times. Everything this week builds on that idea: break a big job into small steps a computer can follow.",
    note: "MAP testing took Tuesday and Wednesday, so we packed a lot into the days we had.",
    topics: [
      ["While loops", "Telling Karel to keep doing something as long as something is true, like \"keep moving while the path is clear.\" Now one program works on any size world, not just one."],
      ["Control structures", "Picking the right tool. Should Karel repeat something a set number of times, repeat until something changes, or make a decision?"],
      ["Debugging", "Finding and fixing mistakes in code. Every programmer writes bugs. Good ones know how to hunt them down."],
      ["Algorithms", "Step-by-step plans that solve a problem. Scholars read an algorithm and explain why it works before they write their own."]
    ],
    word: {
      term: "Debugging",
      def: "Finding and fixing errors in code.",
      extra: "The first computer \"bug\" on record was a real moth stuck inside a Harvard computer in 1947. Grace Hopper's team taped it into their logbook."
    },
    home: [
      ["Talk in loops", "\"While there are dishes in the sink, wash one.\" \"While it's raining, keep the umbrella up.\" Ask your scholar to make up one of their own. If they can, they get it."],
      ["Play Be the Computer", "Have your scholar give you step-by-step directions to make a PB&J, and follow them exactly. Forgot to say \"open the jar\"? Don't open it. It gets ridiculous fast, and that's the lesson: an algorithm has to be precise."],
      ["When they're stuck, don't fix it", "Our class norm is Debug First: read the error, find the line, try something different. Your best move is asking, \"What did the error message say?\""],
      ["Practice from home", "CodeHS works in any browser at codehs.com with the login from class. Fifteen minutes a couple nights a week adds up."]
    ],
    upcoming: [
      ["Next week", "Scholars finish Karel with challenge puzzles, then we move into writing Python."],
      ["Oct 14 and 15", "Parent-Teacher Conferences (afternoon)"]
    ]
  }
];

/* ------------------------------------------------------------
   CS WORDS
   Every Word of the Week is added automatically. Put extra
   terms here.
   ------------------------------------------------------------ */
const EXTRA_WORDS = [
  ["Algorithm", "A step-by-step plan for solving a problem. A recipe is an algorithm."],
  ["Loop", "Code that repeats. A for loop repeats a set number of times; a while loop repeats as long as something stays true."],
  ["Function", "A named set of instructions you can use again and again. Scholars wrote a `turn_right` function so Karel could turn right with one command."],
  ["Bug", "A mistake in code that makes a program do the wrong thing or stop working."]
];

/* ------------------------------------------------------------
   COURSE MAP
   [id, when, title, description, isProject]
   Set CURRENT_UNIT_ID above to one of these ids.
   ------------------------------------------------------------ */
const UNITS = [
  ["u1","August","Welcome and course setup","Getting logged in, learning the norms, meeting the class."],
  ["u2","Late Aug to September","Programming with Karel","Scholars give step-by-step commands to Karel, a robot on a grid. They learn functions, loops, if statements, and debugging."],
  ["u3","Late Sept to October","Basic Python","Printing messages, storing information in variables, asking the user questions, and doing math with code."],
  ["u4","October","Mad Libs","A fill-in-the-blank word game your scholar builds from scratch.", true],
  ["u5","October to November","Conditionals","Teaching programs to make decisions: if this happens, do that. Ends with the first unit test."],
  ["u6","November","Quiz Game","A playable quiz your scholar designs and codes.", true],
  ["u7","November to December","Looping","Repeating code to handle big jobs, like counting, adding up totals, or asking until the answer is right."],
  ["u8","December","Password Authenticator","A program that checks whether a password is correct.", true],
  ["u9","December","Functions and exceptions","Building reusable pieces of code and handling errors so programs don't crash."],
  ["u10","December to January","Strings","Working with text: searching it, slicing it, changing it."],
  ["u11","January","Game of Pig","A dice game where scholars code the rules and scoring.", true],
  ["mid","Late January","Semester review and midterm","A check on everything from the first half of the year."],
  ["u12","February","Data structures","Storing lots of information at once in lists and similar tools."],
  ["u14","Late Feb to March","Guess the Word","A word-guessing game built with data structures.", true],
  ["u15","March","Files","Programs that read and save information in files."],
  ["u16","March","Roles on a software team","How real engineering teams work: developers, testers, designers, project managers."],
  ["sup","April to May","Classes, objects, and graphics","Organizing bigger programs and making visual, interactive code."],
  ["cap","Late May to June","Capstone project","Scholars pick and build their own project."],
  ["fin","June","Final exam and showcase","Families are invited to see what scholars built this year.", true]
];

/* ------------------------------------------------------------
   CAREERS
   [image name, title, description]
   Image lives at images/careers/<image name>.jpg
   ------------------------------------------------------------ */
const CAREERS = [
  ["software-developer", "Software Developer", "Builds the apps and programs people use every day, from school websites to banking apps."],
  ["data-scientist", "Data Scientist", "Finds patterns in huge amounts of information to help cities, hospitals, and companies make better decisions."],
  ["cybersecurity-analyst", "Cybersecurity Analyst", "Protects computer systems and personal information from hackers."],
  ["cloud-engineer", "Cloud Engineer", "Runs the giant networks of servers that store photos, stream video, and power apps."],
  ["ai-engineer", "AI Engineer", "Designs and trains artificial intelligence systems like chatbots, image recognition, and voice assistants."],
  ["system-administrator", "System Administrator", "Keeps an organization's computers, accounts, and networks running smoothly."],
  ["network-engineer", "Network Engineer", "Designs and fixes the connections that let computers talk to each other, from Wi-Fi to the internet itself."],
  ["game-developer", "Game Developer", "Codes the rules, physics, and characters that make video games work."],
  ["mobile-app-developer", "Mobile App Developer", "Builds apps for phones and tablets."],
  ["blockchain-developer", "Blockchain Developer", "Builds secure digital record systems used for things like payments and tracking."]
];

/* ------------------------------------------------------------
   STUDY GUIDES
   Newest first. Inline formatting inside any text:
     `code`          shows as code
     **bold**        shows as bold
     [text](#page)   link, e.g. [Study Guides](#guides)
   Block types: p, list, table, code, callout.
   ------------------------------------------------------------ */
const STUDY_GUIDES = [
  {
    id: "unit-9",
    label: "Unit 9: Functions and Exceptions",
    title: "Unit 9 quiz study guide",
    quiz: "The Unit 9 quiz (CodeHS 9.6.1) is 15 multiple choice questions on functions and exceptions.",
    intro: [
      { type: "p", text: "Almost every question asks you to read a short program and say what it prints, or which version of a program works. They fall into five buckets: writing and calling functions, parameters, where variables live, return values, and exceptions." },
      { type: "p", text: "Don't just read this. Grab a pencil and trace the code line by line, writing down what each variable holds. Scholars who trace on paper get these right. Scholars who guess in their head get tricked by the answer choices that look almost the same." },
      { type: "callout", text: "**Debug First.** If two answer choices look nearly identical, find the one tiny difference between them. That difference is what the question is testing." }
    ],
    sections: [
      {
        title: "Writing and calling functions",
        blocks: [
          { type: "p", text: "A function is a named set of instructions. You define it once with `def`, then call it as many times as you want. Defining is writing the recipe. Calling is cooking." },
          { type: "code", text: "def say_hi(name):\n    print(\"hi \" + name)\n\nsay_hi(\"Margaret\")" },
          { type: "p", text: "**Check every definition for four things:** the word `def`, a name, parentheses, and a colon at the end, with the body indented underneath. `function say_hi(name):` is JavaScript, not Python. `def say_hi:` is missing the parentheses." },
          { type: "p", text: "**Python has to read the definition before the call.** Call a function above its `def` line and you get a `NameError` saying the name isn't defined. The definition doesn't have to be at the top of the file. It just has to come first." },
          { type: "p", text: "**Straight quotes only.** Curly quotes, the kind a word processor makes, are a syntax error in Python. If a quiz answer has `‘Polly’` with curly quotes, it breaks." },
          { type: "table",
            head: ["Looks like", "What it is", "Works?"],
            rows: [
              ["`def greet():`", "A correct definition", "Yes"],
              ["`def greet:`", "Missing parentheses", "No"],
              ["`function greet():`", "JavaScript, not Python", "No"],
              ["`greet()` above the `def`", "Called before it exists", "No, NameError"]
            ] }
        ]
      },
      {
        title: "Parameters and default values",
        blocks: [
          { type: "p", text: "A parameter is a variable in the parentheses of the `def` line. It lets you hand a function information. The value you pass in when you call the function is the argument." },
          { type: "code", text: "def balloon_choice(color):\n    print(\"I would like a \" + color + \" balloon.\")\n\nballoon_choice(\"green\")" },
          { type: "p", text: "**Match them up.** A function with one parameter needs one argument. A function with empty parentheses, like `def balloon_choice():`, can't take an argument (that's a `TypeError`), and it can't use a `color` that nobody handed it (that's a `NameError`)." },
          { type: "p", text: "**Default values** give a parameter a starting value so the function still works when nobody fills it in:" },
          { type: "code", text: "def say_hi(first_name=\"John\", last_name=\"Doe\"):\n    print(\"hi \" + first_name + \" \" + last_name)\n\nsay_hi(\"Polly\")   # hi Polly Doe" },
          { type: "p", text: "Arguments fill in from left to right. One argument fills the first parameter. The second keeps its default." },
          { type: "callout", text: "**The rule the quiz loves:** parameters with defaults go LAST. `def area(width, height=10):` works. `def area(width=10, height):` is a SyntaxError, because Python can't tell which parameter a single argument is meant for." }
        ]
      },
      {
        title: "Where variables live (scope)",
        blocks: [
          { type: "p", text: "Think of two boxes. The global box holds variables made outside any function. Each function gets its own box for the variables made inside it. When a function ends, its box is thrown away." },
          { type: "table",
            head: ["Situation", "What happens"],
            rows: [
              ["Read an outside variable from inside a function", "Works. The function looks in its own box, then in the global box."],
              ["Make a variable inside a function, then use it outside", "`NameError`. That variable was thrown away when the function ended."],
              ["Give a function a variable with the same name as an outside one", "Python makes a second, separate variable. The outside one never changes."]
            ] },
          { type: "p", text: "**The same-name trap** is where the quiz tricks people. Here's the pattern:" },
          { type: "code", text: "name = \"Tracy\"\n\ndef print_hello(name):\n    name = \"Turtle\"\n    print(\"hello \" + name)\n\nprint_hello(name)\nprint(name)" },
          { type: "p", text: "This prints `hello Turtle`, then `Tracy`. Inside the function, `name` is its own box with its own value. The outside `name` was never touched." },
          { type: "p", text: "**A parameter does the same thing.** If a function has a parameter called `x_pos`, the value you pass in is what the function uses. The global `x_pos` sitting outside is ignored while the function runs, and it's still exactly what it was when the function ends." },
          { type: "p", text: "**How to trace it:** draw the two boxes. Fill in the global box first. Every time a function is called, draw a new box for it and fill in its parameters. Cross the box out when the function ends." }
        ]
      },
      {
        title: "Return values",
        blocks: [
          { type: "p", text: "Printing shows something on the screen for a person. Returning hands a value back to the code that called the function, so the program can use it." },
          { type: "table",
            head: ["", "`print`", "`return`"],
            rows: [
              ["Who gets the value?", "The person looking at the screen", "The code that called the function"],
              ["Can you store it in a variable?", "No, you get `None`", "Yes"],
              ["Can you do math with it?", "No", "Yes"]
            ] },
          { type: "code", text: "def double(n):\n    print(n * 2)\n\nresult = double(4)   # prints 8\nprint(result)        # prints None" },
          { type: "p", text: "A function that prints but never returns hands back `None`. That's Python's way of saying \"nothing came back.\"" },
          { type: "p", text: "**`return` ends the function.** Any line after a `return` inside that function never runs." },
          { type: "p", text: "**Functions can call other functions.** Work from the inside out, the same way you would in math class:" },
          { type: "code", text: "def add_two(x):\n    return x + 2\n\ndef times_three(x):\n    return x * 3\n\nprint(add_two(times_three(4)))   # times_three(4) is 12, then add_two(12) is 14\nprint(times_three(add_two(4)))   # add_two(4) is 6, then times_three(6) is 18" },
          { type: "p", text: "Same two functions, different order, different answers. Always solve the innermost call first." },
          { type: "p", text: "**Adding two calls is not nesting.** `add_two(x) + times_three(x)` runs both functions on the same `x` and adds the results. With `x` as 4 that's 6 plus 12, which is 18." }
        ]
      },
      {
        title: "Exceptions: try and except",
        blocks: [
          { type: "p", text: "An exception is what Python raises when something goes wrong and the program doesn't know how to continue. Without a plan, the program crashes. A `try` and `except` is the plan." },
          { type: "code", text: "try:\n    number = int(input(\"Enter a number: \"))\n    print(\"Your number: \" + str(number))\nexcept ValueError:\n    print(\"That wasn't a number!\")" },
          { type: "p", text: "Python tries the lines under `try`. If one of them raises a `ValueError`, it jumps straight to `except`. If nothing goes wrong, `except` is skipped." },
          { type: "table",
            head: ["Input to `int()`", "Result"],
            rows: [
              ["`5` or `-4`", "Works. Negative numbers are fine for `int()`."],
              ["`hi` or `Four`", "`ValueError`"],
              ["`3.0` or `1.2`", "`ValueError`. `int()` can't read a decimal point."],
              ["`*`", "`ValueError`"]
            ] },
          { type: "p", text: "**Errors and rules are different jobs.** A negative number isn't an exception. Python has no problem with `-4`. If you want to reject it, you need an `if` statement. `except` handles errors. `if` handles rules." },
          { type: "p", text: "**`except` only catches the error you name.** `except ValueError` catches a `ValueError` and nothing else. If a different error shows up, like `ZeroDivisionError`, the program still crashes." },
          { type: "p", text: "**The retry loop.** Put `try` inside a `while True` loop and use `return` to leave once the input is good:" },
          { type: "code", text: "def get_positive_number():\n    while True:\n        try:\n            number = int(input(\"Enter a positive number: \"))\n            if number > 0:\n                return number\n            print(\"The number must be positive!\")\n        except ValueError:\n            print(\"That wasn't a number!\")" },
          { type: "p", text: "To trace this one, take the inputs one at a time. For each, ask two questions: does `int()` crash on it, and if not, does it pass the `if`? A decimal crashes `int()`, so it goes to `except`. A negative number passes `int()` but fails the `if`. Only a good number reaches `return`." },
          { type: "p", text: "**Why programmers use try and except:** to handle errors gracefully, either by fixing the problem or by showing a useful message instead of letting the program crash." }
        ]
      }
    ],
    practice: {
      intro: "Try all ten before you look at the answers. Trace each one on paper first.",
      questions: [
        { q: "Which line starts a correct function definition?",
          choices: ["`def greet:`", "`function greet():`", "`greet(): def`", "`def greet():`"],
          answer: "D", why: "A Python function needs `def`, a name, parentheses, and a colon." },
        { q: "What does this program print?",
          code: "def shout(word):\n    print(word + \"!\")\n\nshout(\"hey\")\nshout(\"hi\")",
          choices: ["`hey!` and then `hi!`", "`word!` twice", "`hey` and then `hi`", "An error"],
          answer: "A", why: "Each call hands a new value to `word`, and the function adds the exclamation point." },
        { q: "What does this program print?",
          code: "def power(base, exp=2):\n    return base ** exp\n\nprint(power(5))",
          choices: ["10", "25", "7", "An error"],
          answer: "B", why: "Only `base` was given, so `exp` keeps its default of 2. 5 to the power of 2 is 25." },
        { q: "Which function definition is NOT valid?",
          choices: ["`def area(w, h):`", "`def area(w=2, h=3):`", "`def area(w=2, h):`", "`def area(w, h=3):`"],
          answer: "C", why: "A parameter with a default can't come before one without a default." },
        { q: "What does this program print?",
          code: "score = 10\n\ndef add_bonus():\n    score = 50\n    print(score)\n\nadd_bonus()\nprint(score)",
          choices: ["50 and then 50", "10 and then 10", "10 and then 50", "50 and then 10"],
          answer: "D", why: "The function makes its own `score`. The outside `score` is still 10." },
        { q: "What happens when this runs?",
          code: "def make():\n    secret = 7\n\nmake()\nprint(secret)",
          choices: ["It prints 7", "It prints None", "It prints 0", "A NameError"],
          answer: "D", why: "`secret` only existed inside the function. It was thrown away when the function ended." },
        { q: "What does this program print?",
          code: "def double(n):\n    print(n * 2)\n\nresult = double(4)\nprint(result)",
          choices: ["8 only", "8 and then 8", "8 and then None", "None only"],
          answer: "C", why: "The function prints 8, but it never returns anything. `result` holds `None`." },
        { q: "What does this program print?",
          code: "def add_two(x):\n    return x + 2\n\ndef times_three(x):\n    return x * 3\n\nprint(add_two(times_three(4)))",
          choices: ["10", "12", "14", "18"],
          answer: "C", why: "The inner call goes first: `times_three(4)` is 12, then `add_two(12)` is 14. The other order would give 18." },
        { q: "What happens when the user types 0?",
          code: "try:\n    n = int(input(\"Number: \"))\n    print(10 / n)\nexcept ValueError:\n    print(\"Not a number\")",
          choices: ["It prints `Not a number`", "It prints 0", "It crashes with a ZeroDivisionError", "It prints 10"],
          answer: "C", why: "`int(\"0\")` works fine, so there's no `ValueError`. Dividing by zero is a different error, and `except ValueError` doesn't catch it." },
        { q: "The user types `abc`, then `4.5`, then `7`. What does this program print?",
          code: "def ask():\n    while True:\n        try:\n            n = int(input(\"> \"))\n            return n\n        except ValueError:\n            print(\"Nope\")\n\nprint(ask())",
          choices: ["`Nope`, then `7`", "`Nope`, `Nope`, then `7`", "`Nope`, `Nope`, then `4.5`", "`7`"],
          answer: "B", why: "`abc` and `4.5` both crash `int()`, so each one prints `Nope` and the loop asks again. `7` works, so `return` ends the function." }
      ]
    },
    closing: "**Missed one?** Go back to that section above, reread it, then try the question again without peeking. Missed 3 or more on scope? Draw the two boxes. Every time."
  },
  {
    id: "unit-2",
    label: "Unit 2: Programming with Karel",
    title: "Unit 2 quiz study guide",
    quiz: "The Unit 2 quiz (CodeHS 2.18.1) is 25 multiple choice questions on Karel.",
    intro: [
      { type: "p", text: "Almost every question falls into one of four buckets: commands and syntax, functions, loops and conditionals, and tracing where Karel ends up." },
      { type: "p", text: "Don't just read this. Grab a pencil. When a question asks where Karel lands, draw a quick grid and move your finger one step at a time. Scholars who trace on paper get these right; scholars who guess in their head don't." },
      { type: "callout", text: "**Debug First.** If an answer feels off, reread the code line by line before you pick." }
    ],
    sections: [
      {
        title: "Karel commands and syntax",
        blocks: [
          { type: "p", text: "Karel is picky. A command only works if it's spelled exactly right, all lowercase, with parentheses at the end." },
          { type: "table",
            head: ["Command", "What it does", "Built in?"],
            rows: [
              ["`move()`", "Moves forward one spot", "Yes"],
              ["`turn_left()`", "Turns 90 degrees left", "Yes"],
              ["`put_ball()`", "Drops one ball on the current spot", "Yes"],
              ["`take_ball()`", "Picks up one ball from the current spot", "Yes"],
              ["`turn_right()`", "Turns 90 degrees right", "Only in SuperKarel (or if you define it)"],
              ["`turn_around()`", "Turns 180 degrees", "Only in SuperKarel (or if you define it)"]
            ] },
          { type: "p", text: "**The traps the quiz loves:**" },
          { type: "list", items: [
            "`move` with no parentheses is wrong. So is `move();` (that semicolon is JavaScript, not Python).",
            "`turn_Left()` is wrong. One capital letter breaks it.",
            "`putball()` is wrong. The underscore matters: `put_ball()`.",
            "A comment in Python starts with `#`. Not `//`, not `/*`. Karel ignores everything after the `#` on that line."
          ] }
        ]
      },
      {
        title: "Functions",
        blocks: [
          { type: "p", text: "A function is how you teach Karel a new command. You define it once with `def`, and then you call it as many times as you want." },
          { type: "code", text: "# Defining it (the recipe)\ndef turn_right():\n    turn_left()\n    turn_left()\n    turn_left()\n\n# Calling it\n# (actually cooking it)\nturn_right()" },
          { type: "p", text: "Check every definition for three things: the word `def`, parentheses after the name, and a colon at the end. `def turn_right:` is missing the parentheses. `function turn_right():` is JavaScript. And a function that calls itself inside its own definition (like `turn_right()` inside `turn_right`) never ends." },
          { type: "p", text: "**Defined vs. called.** Count the `def` lines to find how many times it's defined. Count the lines where the name shows up by itself with `()` to find how many times it's called. Defining the same function twice is a mistake; the second one just overwrites the first." },
          { type: "p", text: "**Why use functions?** Three reasons, and the quiz wants all of them: they break a big program into smaller parts, they stop you from repeating code, and they make the program easier to read." },
          { type: "p", text: "**Top down design** means you start with the biggest problem and keep breaking it into smaller pieces until each piece is easy to solve. Big to small. Not the other way around." },
          { type: "p", text: "**Preconditions and postconditions** are comments that describe a function:" },
          { type: "list", items: [
            "**Precondition:** what has to be true before the function runs (where Karel is, which way it faces).",
            "**Postcondition:** what's true after it runs. A good postcondition is specific: where Karel ended up and which direction it's facing."
          ] }
        ]
      },
      {
        title: "Loops and conditionals",
        blocks: [
          { type: "p", text: "The big question on this quiz: do you know how many times something repeats, or are you waiting for something to change?" },
          { type: "table",
            head: ["Structure", "Use it when", "Example"],
            rows: [
              ["for loop", "You know the exact number of repeats", "Put down 300 balls"],
              ["while loop", "You repeat until a condition changes", "Move until you hit a wall"],
              ["if statement", "You do something once, only if a condition is true", "Take a ball if one is there"],
              ["if / else", "You pick one of two paths", "Take a ball if there is one, otherwise put one down"]
            ] },
          { type: "p", text: "**For loops.** `for i in range(5):` runs exactly 5 times. The colon is required, and it's `range(5)`, not `range = 5`. If a question asks how many times Karel moves, count the moves outside the loop too." },
          { type: "p", text: "**While loops.** `while no_balls_present(): move()` keeps moving until Karel lands on a ball. `while balls_present(): take_ball()` keeps picking up until the spot is empty. Read the condition out loud: \"while there are balls here, take one.\"" },
          { type: "p", text: "**Conditions vs. commands.** A condition asks a yes or no question: `front_is_clear()`, `balls_present()`, `left_is_blocked()`. A command does something: `turn_left()`, `take_ball()`. Only conditions go after `if` or `while`." },
          { type: "p", text: "**The fencepost problem.** In Cleanup Karel, the `while front_is_clear()` loop stops when Karel reaches the wall, so the last spot never gets checked inside the loop. That's why there's one more `if balls_present():` after it: to grab the last ball if there is one." },
          { type: "p", text: "**Indentation.** In Python, the indent is what tells the computer which lines belong inside the loop or `if`. It also shows the structure and makes code easier for people to read. On the quiz, that means \"all of the above.\"" }
        ]
      },
      {
        title: "Tracing Karel",
        blocks: [
          { type: "p", text: "About a third of the quiz is \"where does Karel end up?\" Get the grid straight first:" },
          { type: "list", items: [
            "**Streets are rows.** Street 1 is the bottom. Moving North takes you to a higher street number.",
            "**Avenues are columns.** Avenue 1 is the far left. Moving East takes you to a higher avenue number.",
            "Karel almost always starts at **Street 1, Avenue 1, facing East** (bottom left corner, looking right)."
          ] },
          { type: "p", text: "**Turning.** Each `turn_left()` goes East, North, West, South, then back to East. Three lefts is the same as one right. Four lefts puts Karel right back where it was facing." },
          { type: "p", text: "**How to trace.** Write two things at the top of your paper: position and direction. Update them after every single line. Don't skip lines because they look boring; the one you skip is the one that matters." },
          { type: "p", text: "**Crash vs. syntax error.** These are different, and the quiz tests both." },
          { type: "table",
            head: ["What happens", "Why", "Example"],
            rows: [
              ["Syntax error", "The code is written wrong, so it won't run at all", "`putball()` instead of `put_ball()`"],
              ["Crash into a wall", "The code is written right, but Karel tries to move where there's a wall", "Karel on Street 1 turns right (now facing South) and calls `move()`"]
            ] },
          { type: "p", text: "A quick way to tell them apart: check the spelling first. If every command is spelled right, then trace to see if Karel runs out of room." }
        ]
      }
    ],
    practice: {
      intro: "Try all ten before you look at the answers. Unless a question says otherwise, Karel starts at Street 1, Avenue 1, facing East in a 5x5 world.",
      questions: [
        { q: "How many times does Karel move?",
          code: "for i in range(4):\n    move()\nmove()",
          choices: ["1", "4", "5", "6"], answer: "C", why: "4 moves inside the loop, plus 1 after it." },
        { q: "Which one is a valid Karel command?",
          choices: ["`Turn_left()`", "`turn_left`", "`turn_left();`", "`turn_left()`"], answer: "D", why: "All lowercase, parentheses, no semicolon." },
        { q: "Karel is on a spot with zero balls. How many balls are there after this runs?",
          code: "for i in range(3):\n    if balls_present():\n        take_ball()\n    else:\n        put_ball()",
          choices: ["0", "1", "2", "3"], answer: "B", why: "No ball, so put one (1). Now there's a ball, so take it (0). Empty again, so put one (1)." },
        { q: "Where does Karel end up, and which way is it facing?",
          code: "move()\nmove()\nturn_left()\nmove()\nturn_left()",
          choices: ["Street 3, Avenue 2, facing North", "Street 2, Avenue 3, facing West", "Street 2, Avenue 3, facing North", "Street 1, Avenue 3, facing West"],
          answer: "B", why: "Two moves East to Avenue 3, turn to North, up to Street 2, turn to West." },
        { q: "What's wrong with this program?",
          code: "def spin():\n    turn_left()\n    turn_left()\n\nspin",
          choices: ["`spin` is defined twice", "`spin` is missing parentheses when it's called", "The indentation is wrong", "Nothing, it runs fine"],
          answer: "B", why: "`spin` by itself doesn't call anything. It has to be `spin()`." },
        { q: "How many times is `hop` defined, and how many times is it called?",
          code: "def hop():\n    move()\n    move()\n\nhop()\nturn_left()\nhop()",
          choices: ["Defined 1, called 2", "Defined 2, called 2", "Defined 1, called 3", "Defined 3, called 2"],
          answer: "A", why: "One `def` line, two `hop()` lines." },
        { q: "Which condition makes Karel walk forward until it reaches a wall?",
          code: "while ________:\n    move()",
          choices: ["`front_is_blocked()`", "`front_is_clear()`", "`balls_present()`", "`move()`"],
          answer: "B", why: "Keep moving while the path is open; the loop stops at the wall." },
        { q: "Karel starts facing East. What's the best postcondition for this function?",
          code: "def turn_around():\n    turn_left()\n    turn_left()",
          choices: ["Karel is facing East", "Karel moved one spot", "Karel is in the same spot, now facing West", "Karel turned left"],
          answer: "C", why: "Two lefts from East is a 180. Karel never moved." },
        { q: "You want Karel to pick up every ball on its current spot, but you don't know how many there are. Which structure fits?",
          choices: ["A for loop", "A while loop", "An if statement", "A new function with no loop"],
          answer: "B", why: "You don't know the count, so repeat until `balls_present()` is false." },
        { q: "What happens when this runs?",
          code: "move()\nmve()\nmove()",
          choices: ["Karel ends on Avenue 3", "Karel ends on Avenue 4", "Karel crashes into a wall", "The code won't run because of a syntax error"],
          answer: "D", why: "`mve()` isn't a real command, so nothing runs." }
      ]
    },
    closing: "**Missed one?** Go back to that section above, reread it, then try the question again without peeking. Missed 3 or more on tracing? Draw the grid. Every time."
  }
];

/* ------------------------------------------------------------
   OUR CLASS page (also where "About Mr. Graham" lives)
   ------------------------------------------------------------ */
const ABOUT = {
  /* Set to "images/mr-graham.jpg" once the photo is in the images
     folder. Leave as null to hide the photo spot. Square works best. */
  photo: null,
  intro: "I teach 9th grade Computer Science at Digital Pioneers Academy. Before the classroom, I spent years building and running technology for real.",
  path: [
    ["U.S. Air Force, Captain", "Communications and Information Systems Officer"],
    ["Web developer", "Built websites and applications as a full-stack developer"],
    ["Amazon Web Services", "Partner Solutions Architect, helping companies build on the cloud"],
    ["Digital Pioneers Academy", "Teaching scholars in Southeast DC to build with code"]
  ],
  why: "I came to teaching because the scholars in this building deserve the same shot at these careers as anyone else in this city. My job is to make sure they leave my class able to build things, not just use them."
};

const OUR_CLASS = {
  intro: "Your scholar is learning Python, a programming language used by real engineers. Here's who's teaching it, what a day looks like, and what we expect from everyone in the room, adults included.",
  norms: [
    ["Bring Your Voice", "Scholars share ideas, ask questions, and explain their thinking out loud. A wrong answer said out loud helps the whole class more than a right answer kept quiet."],
    ["Debug First", "When code breaks, scholars read the error message and try to find the problem before raising a hand. That's what programmers do all day."],
    ["Try Different Approaches", "There's almost always more than one way to solve a coding problem. If the first idea doesn't work, try a second one."],
    ["Stay Focused", "Laptops are for CodeHS during class. Staying on task is how scholars finish their work in the room instead of at home."]
  ],
  period: [
    ["Do Now", "A few quick questions on paper to warm up and connect to what we learned last time."],
    ["Mini-lesson", "I teach the new idea and we work through an example together. Scholars take notes on a paper notecatcher, so the thinking happens before the laptops open."],
    ["Coding practice", "Scholars write and test programs in CodeHS, on their own or with a partner."],
    ["Check for understanding", "A short question at the end so I know who has it and who needs more help tomorrow."]
  ]
};

/* ------------------------------------------------------------
   PAGE INTROS
   ------------------------------------------------------------ */
const MAP_INTRO = "Here's the path for the year. Dates move a little when testing, snow days, or assemblies come up, so think of these as seasons, not deadlines. Projects are labeled.";

const WORDS_INTRO = "When your scholar says \"my loop won't stop,\" this is where to look. Every Word of the Week lands here, so the list grows all year.";

const CAREERS_PAGE = {
  intro: "The skills your scholar is building right now, like breaking a problem into steps and fixing what's broken, are the same skills these careers run on.",
  stat: {
    value: "$139K",
    label: "Average yearly pay for computer and math jobs in the DC metro area.",
    source: "Based on an average hourly wage of $66.87. Source: U.S. Bureau of Labor Statistics, May 2025."
  },
  talk: "**Talk about it at home.** Ask your scholar which of these jobs sounds most interesting and why. There's no wrong answer, and it tells you a lot about what gets them excited."
};

/* ------------------------------------------------------------
   KAREL CHALLENGES: hint ladders
   Lives at #challenges, inside the Study tab.

   Each challenge has three hints and a plan in plain English.
   The plan is pseudocode on purpose: scholars still have to do
   the translating. Scholars open the hints one at a
   time; hint 2 stays locked until hint 1 is open. The code frame
   is locked behind all three hints on purpose. Order matters:
   hint 1 nudges, hint 2 names the structure, hint 3 gives the
   shape of the answer without the finished code.
   ------------------------------------------------------------ */
const CHALLENGES_INTRO = "These are the hardest puzzles of the unit and almost nobody gets them on the first try. Work the six steps first. When you're truly stuck, start the timer on a hint, keep working while it runs, and open it only if you still need it.";

/* How long a scholar waits before each hint opens, in seconds.
   The fourth number is the wait for the plan, which is the last
   rung on the ladder. The timer starts when they tap the button
   and keeps running if they switch tabs or reload. Change these
   numbers to make hints come faster or slower. */
const HINT_WAIT = [120, 120, 180, 300];

const CHALLENGE_STEPS = [
  ["Read it twice", "Say the goal out loud in your own words before you touch the keyboard."],
  ["Pre and post", "Where does Karel start and end? Position AND direction, both times."],
  ["Find the repeat", "What small job happens over and over? That job is your function."],
  ["Name your functions", "Two or three. Names that say what they do."],
  ["Pseudocode", "Plain English with indents. No Python yet."],
  ["Translate and test", "Turn each pseudocode line into code. Run it on more than one world."]
];

const CHALLENGES = [
  {
    id: "fetch",
    num: "2.17.1",
    title: "Fetch",
    goal: "A ball is up on a shelf. Karel is on the floor. Go get the ball and bring it back to the start.",
    pre: "Bottom left corner, facing east.",
    post: "Back at the start, with the ball on (1, 1).",
    idea: "The trip up to the shelf and the trip back are the same path. Write the path once as a function, then call it twice. That is what functions are for.",
    hints: [
      "Trace the path with your finger, from Karel to the ball. Write the moves and turns on paper before you type anything.",
      "After Karel takes the ball, turn it around. That exact same path now takes Karel home.",
      "The main program is six lines: go to the ball, take it, turn around, come back, turn around, put it down."
    ],
    plan:
      "To go to the ball:\n" +
      "    Follow the path from the floor up to the shelf\n" +
      "\n" +
      "To come back:\n" +
      "    Follow that same path again\n" +
      "\n" +
      "Main program:\n" +
      "    Go to the ball\n" +
      "    Take the ball\n" +
      "    Turn around\n" +
      "    Come back\n" +
      "    Turn around\n" +
      "    Put the ball down",
    tests: [
      "The ball ends on square (1, 1).",
      "Karel is back where Karel started.",
      "Every function has a comment above it."
    ]
  },
  {
    id: "racing",
    num: "2.17.2",
    title: "Racing Karel",
    goal: "Karel runs 8 laps around the racetrack and drops a ball at every corner. It has to work on a racetrack of any size.",
    pre: "On the track, facing along one side.",
    post: "Back at the starting spot, 8 balls on each corner.",
    idea: "One lap is four sides. One side is: move until the wall, put a ball down, turn. Write the side, loop it 4 times for a lap, loop the lap 8 times for the race.",
    hints: [
      "You do not know how long a side is, and it changes from world to world. That rules out a for loop for the moving. Which loop keeps going until something stops it?",
      "One side is: keep moving while the front is clear, then put a ball down and turn.",
      "Three pieces. One function runs a single side. A second one calls it four times for a lap. The main program calls the lap eight times."
    ],
    plan:
      "To run one side:\n" +
      "    While the front is clear:\n" +
      "        Move\n" +
      "    Put a ball down\n" +
      "    Turn left\n" +
      "\n" +
      "To run one lap:\n" +
      "    Repeat 4 times:\n" +
      "        Run one side\n" +
      "\n" +
      "Main program:\n" +
      "    Repeat 8 times:\n" +
      "        Run one lap",
    tests: [
      "8 balls on every corner, not 7 and not 9.",
      "Karel finishes where Karel started.",
      "Switch to a different racetrack world. It still works."
    ]
  },
  {
    id: "tower",
    num: "2.17.3",
    title: "Tower Builder",
    goal: "Build a tower of 3 balls on every odd column: 1st, 3rd, 5th, and so on. Any size world.",
    pre: "First row, first column, facing east.",
    post: "A 3 ball tower on every odd column.",
    idea: "Build a tower, skip a column, build again. \"Skip a column\" means move twice. Karel has to check that the front is clear before each move, or Karel crashes at the end of the world.",
    hints: [
      "Break it in two. One function builds a tower and brings Karel back down. The main program handles moving across the world.",
      "To build the tower: turn left, then three times over, put a ball down and move. Then turn around, run back down to the wall, and turn left to face east again.",
      "Moving across: keep moving while the front is clear, and check that the front is still clear before the second move. That check is what keeps Karel from crashing on the last column."
    ],
    plan:
      "To build one tower:\n" +
      "    Turn left\n" +
      "    Repeat 3 times:\n" +
      "        Put a ball down\n" +
      "        Move\n" +
      "    Turn around\n" +
      "    Move until the wall\n" +
      "    Turn left     (now facing east again)\n" +
      "\n" +
      "Main program:\n" +
      "    Build one tower\n" +
      "    While the front is clear:\n" +
      "        Move\n" +
      "        If the front is clear:\n" +
      "            Move\n" +
      "            Build one tower",
    tests: [
      "Towers on columns 1, 3, 5, and so on. Nothing on the even columns.",
      "Every tower is exactly 3 balls.",
      "Try a world with an even number of columns, and one with a single column."
    ]
  },
  {
    id: "cleanup",
    num: "2.17.4",
    title: "Super Cleanup Karel",
    goal: "Balls are scattered everywhere. Clean the whole world, any size, balls anywhere.",
    pre: "Bottom left corner, facing east.",
    post: "Every ball picked up. Karel can end anywhere, facing any direction.",
    idea: "Clean one row. Walk back to the start of that row. Move up. Repeat. Four small functions beat one giant program.",
    hints: [
      "Do not try to write the whole thing at once. Get one row cleaning first, then worry about the next row.",
      "A spot might be empty, so check whether balls are present before you take one. Taking from an empty square crashes Karel.",
      "How does Karel know there is another row above? Facing east, the row above is on Karel's left, so check whether the left is clear. Clean the last row after the loop ends."
    ],
    plan:
      "To clean this spot:\n" +
      "    If there are balls here:\n" +
      "        Take a ball\n" +
      "\n" +
      "To clean one row:\n" +
      "    While the front is clear:\n" +
      "        Clean this spot\n" +
      "        Move\n" +
      "    Clean this spot   (the last square)\n" +
      "\n" +
      "To come back:\n" +
      "    Turn around\n" +
      "    Move until the wall\n" +
      "    Turn around\n" +
      "\n" +
      "To move up one row:\n" +
      "    Turn left, move, turn right\n" +
      "\n" +
      "Main program:\n" +
      "    While there is a row above:\n" +
      "        Clean one row\n" +
      "        Come back\n" +
      "        Move up one row\n" +
      "    Clean one row     (the top one)",
    tests: [
      "The world is completely empty at the end.",
      "Karel never crashes trying to take a ball from an empty square.",
      "Run it on a different world with balls in different places."
    ]
  },
  {
    id: "double",
    num: "2.17.5",
    title: "Double Tennis Balls",
    goal: "A pile of balls sits one square ahead. Karel does not know how many. Double the pile, leave no strays, and end where Karel started facing east.",
    pre: "1st street, 1st avenue, facing east. The pile is at 1st street, 2nd avenue.",
    post: "Double the balls on that same square, nothing anywhere else, Karel home facing east.",
    idea: "Karel cannot count. But Karel can ask \"are there balls here?\" Take one ball and put two down next door. Repeat until the pile is gone. Next door now holds double. Then carry them back one at a time.",
    hints: [
      "This is the hardest one. Start with the only question Karel can ask: are there balls here? Everything is built on that.",
      "Take one ball from the pile, move, put down two, come back. Repeat while there are still balls. The new pile is twice the size of the old one.",
      "Now the doubled pile is in the wrong spot. Move to it and carry the balls back one at a time. Then walk home and face east."
    ],
    plan:
      "To take one and leave two:\n" +
      "    Take a ball\n" +
      "    Move\n" +
      "    Put a ball down, twice\n" +
      "    Turn around, move, turn around\n" +
      "\n" +
      "To carry one back:\n" +
      "    Take a ball\n" +
      "    Move\n" +
      "    Put a ball down\n" +
      "    Turn around, move, turn around\n" +
      "\n" +
      "To double the pile:\n" +
      "    While there are balls here:\n" +
      "        Take one and leave two\n" +
      "    Move, turn around\n" +
      "    While there are balls here:\n" +
      "        Carry one back\n" +
      "    Move, turn around\n" +
      "\n" +
      "Main program:\n" +
      "    Move to the pile\n" +
      "    Double the pile\n" +
      "    Turn around, move, turn around",
    tests: [
      "Start with 3 balls. End with 6.",
      "Start with 0 balls. The program still runs and nothing breaks.",
      "No balls anywhere except 1st street, 2nd avenue.",
      "Karel ends at 1st street, 1st avenue facing east."
    ]
  }
];

/* Shown at the bottom of the challenges page. */
const CHALLENGE_BUGS = [
  ["Karel crashes into a wall.", "A `move()` ran when the front was blocked. Put it inside a while loop or check `front_is_clear()` first."],
  ["\"There is no ball here\" error.", "`take_ball()` ran on an empty square. Guard it with `if balls_present():`."],
  ["Karel does the first row and stops.", "Your loop only runs once, or Karel never came back to the start of the row."],
  ["Works on one world, not another.", "You hard coded a number that changes between worlds. Replace that count with a while loop."],
  ["Nothing happens at all.", "You defined the functions but never called them. Check the bottom of your program."],
  ["Red error about indentation.", "Lines inside a def, a loop, or an if all have to be indented the same amount."]
];

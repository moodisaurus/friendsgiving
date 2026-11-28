document.getElementById("title").textContent="Mystery Character Bracket";

const questions = [
    "Who would win in a fight (with powers)?",
    "Who would win in a fight (with no powers)?",
    "There's only one bed! Who would you rather share a bed with?",
    "Who would get cancelled on twitter?",
    "If you locked both of them in a room who would come out crying first?",
    "Who would be a worse roommate?",
    "Who would survive longer on a deserted island?",
    "Who would get promoted faster while working at mcDonald's?",
    "Who could actually survive a corporate 9 to 5?",
    "Who would win in a race?",
    "If both characters begged for money who would you give it to?",
    "Who would you trust more to babysit your kids?",
    "Who would throw a better party?",
    "Who would you trust to watch your drink at a bar?",
    "Who would make a better husband/wife?",
    "Who has a better smile?",
    "Who is more likely to win the lottery?",
    "Who is funnier?",
    "Who puts the nightmare in the nightmare blunt rotation?",
    "Who would win in a soccer match?",
    "Who would you trust as your desinated driver?",
    "Fuck Marry Kill - who would you rather fuck?",
    "Fuck Marry Kill - who would you rather marry?",
    "Fuck Marry Kill - who would you rather kill?"
]

const characters = [
    { id: 1, name: "Bakugou Katsuki", image: "Images/Bakugo.jpg"},
    { id: 2, name: "Buggy the Clown", image: "Images/Buggy.jpg"},
    { id: 3, name: "Gojo Satoru", image: "Images/Gojo.jpg"},
    { id: 4, name: "Oikawa Tooru", image: "Images/Oikawa.jpg"},
    { id: 5, name: "Yagami Light", image:"Images/Yagami Light.jpg"},
    { id: 6, name: "Zen'in Naoya", image: "Images/Naoya.jpg"},
    { id: 7, name: "Dio Brando", image: "Images/Dio.jpg"},
    { id: 8, name: "Death the Kid", image: "Images/Death the Kid.jpg"},
    { id: 9, name: "Mei Mei", image: "Images/Meimei.jpg"},
    { id: 10, name: "Jumin Han", image: "Images/Jumin Han.jpg"},
    { id: 11, name: "Tonpa", image: "Images/Tonpa.jpg"},
    { id: 12, name: "Reigen Arataka", image: "Images/Reigen.jpg"},
    { id: 13, name: "Sasuke", image: "Images/Sasuke.jpg"},
    { id: 14, name: "Big Mom", image: "Images/Big Mom.jpg"},
    { id: 15, name: "Dazai Osamu", image: "Images/Dazai Osamu.jpg" },
    { id: 16, name: "Power", image: "Images/Power.jpg"},
    { id: 17, name: "Dr. Stein", image: "Images/Dr. Stein.jpg"},
    { id: 18, name: "Endeavor", image: "Images/Endeavor.jpg"},
    { id: 19, name: "Frieren", image: "Images/Frieren.jpg"},
    { id: 20, name: "Hisoka", image: "Images/Hisoka.jpg"},
    { id: 21, name: "Itoshi Rin", image: "Images/Itoshi Rin.jpg"},
    { id: 22, name: "Jabber Wonger", image: "Images/Jabber Wonger.jpg"},
    { id: 23, name: "James", image: "Images/James.jpg"},
    { id: 24, name: "Kaeya", image: "Images/Kaeya.jpg"},
    { id: 25, name: "Seto Kaiba", image: "Images/Kaiba.jpg"},
    { id: 26, name: "Koro-sensei", image: "Images/Koro-sensei.jpg"},
    { id: 27, name: "Laios", image: "Images/Laios.jpg"},
    { id: 28, name: "Natsu Dragneel", image: "Images/Natsu Dragneel.jpg"},
    { id: 29, name: "Osomatsu", image: "Images/Osomatsu.jpg"},
    { id: 30, name: "Takemitchy", image: "Images/Takemitchy.jpg"},
    { id: 31, name: "Todo Aoi", image: "Images/Todo.jpg"},
    { id: 32, name: "Roronoa Zoro", image: "Images/Zoro.jpg"}
]

//create variables
let Character1 
let Character1_img = document.getElementById("img1");
let Character2
let Character2_img = document.getElementById("img2");
let WINNER
let WINNER_img = document.getElementById("winner");

let Iterator = []
let next_round = []
let showQuestion = document.getElementById("question");
showQuestion.textContent = ""

let start = document.getElementById("start")
let title = document.getElementById("title")
let done = document.getElementById("done")
done.style.display = 'none'



//randomize question and character
    function randomizeQuestions() {
        return questions[Math.floor(Math.random() * questions.length)];
    }

//randomize characters
    function randomizeCharacters(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr
    }


    
//starting the game when clicking start button
start.addEventListener("click", function() {
    title.style.display = 'none'
    start.style.display = 'none'
    Character1_img.style.display = ""
    Character2_img.style.display = ""
    showQuestion.style.display = ""


    //clear winners
    let next_round =[]
    let round_counter = 0

    //set variables
    const randomizedCharacters = randomizeCharacters(characters);
    let Iterator = randomizedCharacters[Symbol.iterator]();

    //display info
    function displayInfo() {
        Character1_img.src = Character1.image;
        Character2_img.src = Character2.image;
        showQuestion.textContent = randomizeQuestions()
        console.log (Character1.name, "vs", Character2.name);
    };


//determine next 2 characters to display
    function nextMatchup() {
        let nextCharacter = Iterator.next();

        // if current round is finished
        if (nextCharacter.done) {
            //check if there are any characters in next round. if none, then bracket finishes
            if (next_round.length == 1) {
                Character1_img.removeAttribute('src');
                Character1_img.style.display ='none';
                Character2_img.removeAttribute('src');
                Character2_img.style.display ='none';
                showQuestion.style.display = 'none';
                
                done.style.display = '';
                done.textContent = "WINNER:";
                WINNER_img.src = next_round[0].image;
            
            return null}

            // move next round characters to current round (new iterator) and empty next round array
            else if (next_round.length > 1) {
                if (next_round.length == 16)
                    {alert("STARTING ROUND 2!!!")};
                
                if (next_round.length == 8)
                    {alert("STARTING ROUND 3!!!")};

                if (next_round.length == 4)
                    {alert("STARTING ROUND 4!!!")};

                if (next_round.length == 2)
                    {alert("STARTING ROUND 5!!!")};

            Iterator = [...next_round][Symbol.iterator]();
            next_round = []
            nextCharacter = Iterator.next();        
            };};

        //character 2 should always be from the correct round bc it will always be even numbers
        Character1 = nextCharacter.value;
        Character2 = Iterator.next().value;

    return {Iterator, Character1, Character2}
    };

            
    //select winner in each round
    function selectWinner() {
        document.getElementById("img1").addEventListener("click", function() {
            console.log(`${Character1.name} wins`)
            next_round.push(Character1);
        nextMatchup();
        displayInfo();
        });
    
        document.getElementById("img2").addEventListener("click", function() {
            console.log(`${Character2.name} wins`)
            next_round.push(Character2);
        nextMatchup();
        displayInfo();
        });
    };

    
    function runGame() {
        // show first two characters
        nextMatchup(Iterator);
        displayInfo();
        selectWinner();
        };

    runGame();

});

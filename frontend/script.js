const moods = {
  happy: [
    "Happiness is not by chance, but by choice.",
    "Keep smiling, because life is a beautiful thing!",
    "Joy is the simplest form of gratitude.",
    "Smile — it’s free therapy!",
"Happiness looks good on you!",
"Enjoy the little things, they make life big.",
"Let your joy burst forth like flowers in the spring.",
"Be the reason someone smiles today.",
"Choose happiness — every single day.",
"Joy shared is joy doubled.",
"The world becomes brighter when you smile."

  ],
  sad: [
    "Every storm runs out of rain.",
    "Tears are words that the heart can’t express.",
    "Even the darkest night will end and the sun will rise.",
     "It’s okay to not be okay — better days are coming.",
    "Your tears water the seeds of future strength.",
    "Every storm passes, even the ones inside your heart.",
    "Sometimes you have to break to shine.",
    "Crying doesn’t make you weak, it makes you human.",
    "Even the darkest clouds bring rainbows after.",
    "Pain is temporary, growth is permanent.",
    "Let your sadness teach you empathy."
  ],
  angry: [
    "For every minute you are angry, you lose sixty seconds of happiness.",
    "Don’t let anger control you; breathe, then act.",
    "Calm minds bring clear solutions.",
     "Don’t let anger steal your peace — breathe first.",
    "Stay calm — your silence speaks louder than rage.",
    "Anger is one letter short of danger.",
    "Control your anger before it controls you.",
    "Turn your anger into energy for change.",
    "Strong people stay calm in chaos.",
    "React less, reflect more.",
    "Your peace is more powerful than your fury."
  ],
  calm: [
    "Peace begins with a deep breath.",
    "Inhale confidence, exhale doubt.",
    "Silence is the sanctuary of wisdom.",
    "Serenity is the art of staying still inside.",
    "Calm is not weakness — it’s power in balance.",
    "Find beauty in simplicity.",
    "Still waters run deep.",
    "Let your mind rest like still water."

  ],
  tired: [
    "Rest if you must, but don’t you quit.",
    "Recharge your soul — tomorrow needs your spark.",
    "Fatigue means you’ve been fighting hard. Take pride, then rest.",
    "Rest is part of the process, not a pause.",
"You’ve done enough for today — breathe.",
"Even the sun sets to rise again.",
"Recharge now, conquer later.",
"Pause. Reflect. Restart.",
"Sometimes rest is the most productive thing you can do.",
"Be gentle with yourself — you’re doing your best.",
"Dream big, but sleep first."

  ]
};

const quoteElement = document.getElementById("quote");
const buttons = document.querySelectorAll(".mood");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    const quotes = moods[mood];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    // Reset animation
    quoteElement.className = "";
    quoteElement.style.opacity = 0;
    quoteElement.textContent = "";


    // Set quote text
    quoteElement.textContent = randomQuote;

    // Delay animation restart slightly for smoother effect
    setTimeout(() => {
      quoteElement.classList.add(getAnimation(mood));
    }, 100);
  });
});

function getAnimation(mood) {
  switch (mood) {
    case "happy": return "bounce";
    case "sad": return "fade";
    case "angry": return "shake";
    case "calm": return "float";
    case "tired": return "blur";
    default: return "fade";
  }
}

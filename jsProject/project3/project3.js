

const quotes = [
  "Small progress each day builds the biggest results.",
  "Discipline will take you places motivation never can.",
  "The only failure is quitting before you learn.",
  "Your future is shaped by what you repeat today.",
  "Confidence grows when you keep promises to yourself.",
  "Don’t wait for opportunity—prepare until it finds you.",
  "Fear shrinks when you face it.",
  "Hard days create strong minds.",
  "Success is built in silence, not in applause.",
  "You don’t need perfect timing—just a brave start.",
  "Growth begins at the edge of comfort.",
  "Every expert was once a beginner who refused to stop.",
  "Focus on progress, not perfection.",
  "Dreams demand action, not excuses.",
  "Patience turns effort into achievement.",
  "Your mindset decides your direction.",
  "Consistency beats intensity.",
  "Learn from yesterday, work for today, build for tomorrow.",
  "Strength is earned through struggle.",
  "The best investment you can make is in yourself."
];

const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*20);
    quote.textContent = quotes[index];

})
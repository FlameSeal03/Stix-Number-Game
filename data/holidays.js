/* ==========================================================
   STICKS: holiday questions
   Around each holiday, the Normal modes switch to that holiday's
   questions. Edit this file to add holidays or questions.

   Each holiday needs:
     name:       shown above the question, for example "Christmas"
     emoji:      shown next to the name
     date:       when the holiday falls, in one of two forms:
                   { month: 12, day: 25 }                  a fixed date
                   { month: 11, weekday: 4, nth: 4 }       the 4th Thursday of
                       November (weekday: 0 = Sunday ... 6 = Saturday)
     daysBefore: how many days before the holiday the theme starts
     daysAfter:  how many days after the holiday it keeps going (optional)
     questions:  same format as questions.js (question, answer, note)

   The daily puzzle shows a different holiday question each day of the
   window, so add at least as many questions as the window has days
   (daysBefore + daysAfter + 1). Fewer questions means some repeat.

   Dates that move each year, like Easter or Hanukkah, are not
   supported yet. Keep a comma after every entry except the last one.
   ========================================================== */

window.STICKS_HOLIDAYS = [

  { name: "Christmas", emoji: "🎄", date: { month: 12, day: 25 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "How many gifts in total does a true love give across all twelve verses of “The Twelve Days of Christmas,” counting every repeat?", answer: 364,
        note: "The twelfth day alone adds up to 78 gifts." },
      { question: "How many reindeer pull Santa’s sleigh in the 1823 poem “A Visit from St. Nicholas,” not counting Rudolph?", answer: 8,
        note: "Rudolph joined the team later, in a story from 1939." },
      { question: "In what year was Rudolph the Red-Nosed Reindeer created for a Montgomery Ward story booklet?", answer: 1939,
        note: "Robert L. May wrote it as a giveaway for the store’s customers." },
      { question: "In what year was Charles Dickens’s “A Christmas Carol” first published?", answer: 1843,
        note: "It came out in December, just in time for Christmas." },
      { question: "In what year was the carol “Silent Night” first performed?", answer: 1818,
        note: "It was first sung at a church in Oberndorf, Austria, on Christmas Eve." },
      { question: "How many ghosts in total visit Scrooge in “A Christmas Carol,” counting Jacob Marley?", answer: 4,
        note: "Marley comes first, then the ghosts of Christmas Past, Present and Yet to Come." },
      { question: "How many arms does a typical snowflake have?", answer: 6,
        note: "Water molecules lock into a six-sided pattern as they freeze." },
      { question: "In what year was the movie “Home Alone” released?", answer: 1990,
        note: "It was filmed largely in the Chicago area." },
      { question: "In what year was the film “It’s a Wonderful Life” released?", answer: 1946,
        note: "It was not a big hit at first and became a holiday classic over the following decades." }
    ] },

  { name: "Halloween", emoji: "🎃", date: { month: 10, day: 31 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "How many legs does a spider have?", answer: 8,
        note: "Spiders are arachnids, not insects, and insects have six legs." },
      { question: "In what year was Bram Stoker’s novel “Dracula” published?", answer: 1897,
        note: "Stoker was an Irish writer who also managed a London theater." },
      { question: "In what year was Mary Shelley’s “Frankenstein” first published?", answer: 1818,
        note: "Shelley was about 20 years old when it came out." },
      { question: "In what year was the original horror film “Halloween” released?", answer: 1978,
        note: "John Carpenter directed it on a small budget." },
      { question: "In what year did the Salem witch trials begin?", answer: 1692,
        note: "The trials in Massachusetts lasted into 1693." },
      { question: "In what year did Orson Welles’s radio drama “The War of the Worlds” air?", answer: 1938,
        note: "It was broadcast on October 30, the night before Halloween." }
    ] },

  { name: "Thanksgiving", emoji: "🦃", date: { month: 11, weekday: 4, nth: 4 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "In what year did Abraham Lincoln proclaim a national day of thanksgiving?", answer: 1863,
        note: "His proclamation set it for the last Thursday of November." },
      { question: "In what year did the Mayflower arrive in North America?", answer: 1620,
        note: "It first reached Cape Cod in November." },
      { question: "How many passengers sailed on the Mayflower in 1620?", answer: 102,
        note: "Many of them did not survive the first winter." },
      { question: "In what year did Congress set Thanksgiving as the fourth Thursday of November?", answer: 1941,
        note: "Before that, the date was chosen each year by the president." },
      { question: "In what year was the first Macy’s Thanksgiving Day Parade held?", answer: 1924,
        note: "It featured live animals from the Central Park Zoo." },
      { question: "How many days did the 1621 harvest feast at Plymouth reportedly last?", answer: 3,
        note: "Edward Winslow described it in a letter." }
    ] },

  { name: "New Year’s", emoji: "🎆", date: { month: 1, day: 1 }, daysBefore: 6, daysAfter: 0,
    questions: [
      { question: "In what year was the first New Year’s Eve ball dropped in Times Square?", answer: 1907,
        note: "That first ball was made of iron and wood and lit with 100 light bulbs." },
      { question: "In what year was the Gregorian calendar introduced?", answer: 1582,
        note: "Pope Gregory XIII introduced it to fix the drift of the older Julian calendar." },
      { question: "In what year BC did Julius Caesar introduce the Julian calendar?", answer: 45,
        note: "That calendar was the first to start the year on January 1." },
      { question: "How many grapes do people in Spain traditionally eat at midnight on New Year’s Eve?", answer: 12,
        note: "They eat one grape for each chime of the clock." },
      { question: "In what year was the first Rose Parade held in Pasadena, California?", answer: 1890,
        note: "It is held every New Year’s Day." }
    ] },

  { name: "Valentine’s Day", emoji: "💘", date: { month: 2, day: 14 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "In what year did Pope Gelasius I set February 14 as St. Valentine’s feast day?", answer: 496,
        note: "That makes the holiday over 1,500 years old." },
      { question: "How many chambers does the human heart have?", answer: 4,
        note: "Two upper atria and two lower ventricles." },
      { question: "In what year did Richard Cadbury begin selling chocolates in decorated boxes?", answer: 1861,
        note: "His heart-shaped boxes became a Valentine’s Day tradition." },
      { question: "How many roses are in a traditional dozen?", answer: 12,
        note: "A dozen red roses is a classic Valentine’s gift." }
    ] },

  { name: "St. Patrick’s Day", emoji: "☘️", date: { month: 3, day: 17 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "How many leaves does a shamrock have?", answer: 3,
        note: "St. Patrick is said to have used it to explain the Holy Trinity." },
      { question: "In what year did Chicago first dye its river green for St. Patrick’s Day?", answer: 1962,
        note: "The dye is still used every year." },
      { question: "In what year was New York City’s first St. Patrick’s Day parade held?", answer: 1762,
        note: "It was organized by Irish soldiers serving in the British military." }
    ] },

  { name: "Independence Day", emoji: "🎇", date: { month: 7, day: 4 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "In what year was the US Declaration of Independence adopted?", answer: 1776,
        note: "The Continental Congress approved it on July 4." },
      { question: "How many delegates signed the Declaration of Independence?", answer: 56,
        note: "John Hancock’s signature is the largest." },
      { question: "How many stars are on the current US flag?", answer: 50,
        note: "The 50-star design took effect on July 4, 1960." },
      { question: "How many stripes are on the US flag?", answer: 13,
        note: "They stand for the original thirteen colonies." },
      { question: "In what year was the Statue of Liberty dedicated?", answer: 1886,
        note: "France gave the statue to the United States as a gift." }
    ] }
];
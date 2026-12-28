/* ==========================================================
   STIX: holiday questions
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
     questions:  same format as questions.js (question, answer, note).
                 Answers must be whole numbers with 2 to 4 digits (10 to 9999).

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
      { question: "In what year did Congress make Christmas a federal holiday?", answer: 1870,
        note: "President Ulysses S. Grant signed the bill." },
      { question: "In what year was Rudolph the Red-Nosed Reindeer created for a Montgomery Ward story booklet?", answer: 1939,
        note: "Robert L. May wrote it as a giveaway for the store’s customers." },
      { question: "In what year was Charles Dickens’s “A Christmas Carol” first published?", answer: 1843,
        note: "It came out in December, just in time for Christmas." },
      { question: "In what year was the carol “Silent Night” first performed?", answer: 1818,
        note: "It was first sung at a church in Oberndorf, Austria, on Christmas Eve." },
      { question: "In what year was Dr. Seuss’s book “How the Grinch Stole Christmas!” published?", answer: 1957,
        note: "The animated TV special followed in 1966." },
      { question: "In what year was Bing Crosby’s recording of “White Christmas” released?", answer: 1942,
        note: "It is often cited as the best-selling single of all time." },
      { question: "In what year was the movie “Home Alone” released?", answer: 1990,
        note: "It was filmed largely in the Chicago area." },
      { question: "In what year was the film “It’s a Wonderful Life” released?", answer: 1946,
        note: "It was not a big hit at first and became a holiday classic over the following decades." },
      { question: "In what year was the first text message sent, reading “Merry Christmas”?", answer: 1992,
        note: "It was sent on December 3 by engineer Neil Papworth." },
      { question: "In what year did the Christmas Truce take place on the Western Front?", answer: 1914,
        note: "Soldiers on both sides paused fighting in some areas during World War I." },
      { question: "In what year was the first electrically lit Christmas tree displayed in New York City?", answer: 1882,
        note: "Edward Johnson, a colleague of Thomas Edison, strung it with red, white and blue bulbs." },
      { question: "In what year was “Jingle Bells” first published?", answer: 1857,
        note: "It was originally titled “One Horse Open Sleigh.”" }
    ] },

  { name: "Halloween", emoji: "🎃", date: { month: 10, day: 31 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "In what year was the movie “Hocus Pocus” released?", answer: 1993,
        note: "It did not do well in theaters at first and became a Halloween favorite later." },
      { question: "In what year was Bram Stoker’s novel “Dracula” published?", answer: 1897,
        note: "Stoker was an Irish writer who also managed a London theater." },
      { question: "In what year was Mary Shelley’s “Frankenstein” first published?", answer: 1818,
        note: "Shelley was about 20 years old when it came out." },
      { question: "In what year was the original horror film “Halloween” released?", answer: 1978,
        note: "John Carpenter directed it on a small budget." },
      { question: "In what year did the Salem witch trials begin?", answer: 1692,
        note: "The trials in Massachusetts lasted into 1693." },
      { question: "In what year did Orson Welles’s radio drama “The War of the Worlds” air?", answer: 1938,
        note: "It was broadcast on October 30, the night before Halloween." },
      { question: "In what year did “It’s the Great Pumpkin, Charlie Brown” first air on TV?", answer: 1966,
        note: "It was broadcast on CBS in late October." },
      { question: "In what year was the Universal Pictures film “Dracula” with Bela Lugosi released?", answer: 1931,
        note: "Lugosi had already played the role on Broadway." },
      { question: "In what year was Edgar Allan Poe’s poem “The Raven” first published?", answer: 1845,
        note: "It appeared in a New York newspaper in January of that year." }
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
      { question: "In what year was the Plymouth harvest feast, often called the first Thanksgiving?", answer: 1621,
        note: "It is believed to have been shared with the Wampanoag people." },
      { question: "In what year was the National Thanksgiving Turkey first formally “pardoned” by a president?", answer: 1989,
        note: "George H. W. Bush made it a formal ceremony." },
      { question: "In what year did the Detroit Lions first play on Thanksgiving Day?", answer: 1934,
        note: "They played the Chicago Bears." },
      { question: "In what year did George Washington issue the first national Thanksgiving proclamation?", answer: 1789,
        note: "He set aside Thursday, November 26, as the day." }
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
        note: "It is held every New Year’s Day." },
      { question: "In what year was Robert Burns’s “Auld Lang Syne” first published?", answer: 1796,
        note: "It was published in the year Burns died." },
      { question: "In what year did euro banknotes and coins enter circulation?", answer: 2002,
        note: "It happened on January 1." },
      { question: "In what year did England and its colonies switch to the Gregorian calendar?", answer: 1752,
        note: "Eleven days were skipped that September to catch the calendar up." }
    ] },

  { name: "Valentine’s Day", emoji: "💘", date: { month: 2, day: 14 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "In what year did Pope Gelasius I set February 14 as St. Valentine’s feast day?", answer: 496,
        note: "That makes the holiday over 1,500 years old." },
      { question: "In what year did Charles, Duke of Orléans, write the earliest known valentine poem?", answer: 1415,
        note: "He wrote it while held prisoner in the Tower of London." },
      { question: "In what year did Richard Cadbury begin selling chocolates in decorated boxes?", answer: 1861,
        note: "His heart-shaped boxes became a Valentine’s Day tradition." },
      { question: "How many roses are in a traditional dozen?", answer: 12,
        note: "A dozen red roses is a classic Valentine’s gift." },
      { question: "In what year did Esther Howland begin selling mass-produced valentines in the United States?", answer: 1847,
        note: "She is often called the Mother of the American Valentine." },
      { question: "In what year was Shakespeare’s “Romeo and Juliet” first printed?", answer: 1597,
        note: "That first edition is known as a quarto." },
      { question: "In what year was the first human heart transplant performed?", answer: 1967,
        note: "Surgeon Christiaan Barnard performed it in Cape Town, South Africa." },
      { question: "In what year was the first fully implanted pacemaker placed in a patient?", answer: 1958,
        note: "It was implanted in Sweden." },
      { question: "In what year was St. Valentine removed from the Catholic Church’s general calendar of saints?", answer: 1969,
        note: "His feast day stayed on some local calendars." }
    ] },

  { name: "St. Patrick’s Day", emoji: "☘️", date: { month: 3, day: 17 }, daysBefore: 7, daysAfter: 0,
    questions: [
      { question: "In what year did St. Patrick’s Day become a public holiday in Ireland?", answer: 1903,
        note: "A law passed that year made it a bank holiday." },
      { question: "In what year did Chicago first dye its river green for St. Patrick’s Day?", answer: 1962,
        note: "The dye is still used every year." },
      { question: "In what year was New York City’s first St. Patrick’s Day parade held?", answer: 1762,
        note: "It was organized by Irish soldiers serving in the British military." },
      { question: "In what year was the Irish Free State established?", answer: 1922,
        note: "It was the first independent Irish state in the 20th century." },
      { question: "In what year was Trinity College Dublin founded?", answer: 1592,
        note: "Queen Elizabeth I granted its charter." },
      { question: "In what year did Ireland become a republic?", answer: 1949,
        note: "The change took effect on Easter Monday." },
      { question: "In what year did the show “Riverdance” debut?", answer: 1994,
        note: "It began as a seven-minute interval act at the Eurovision Song Contest." },
      { question: "In what year was the rock band U2 formed in Dublin?", answer: 1976,
        note: "The members were still in school when it began." },
      { question: "In what year was the first St. Patrick’s Day parade held in Savannah, Georgia?", answer: 1824,
        note: "Savannah’s parade is one of the oldest in the country." }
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
        note: "France gave the statue to the United States as a gift." },
      { question: "In what year did both John Adams and Thomas Jefferson die on July 4?", answer: 1826,
        note: "It was the 50th anniversary of the Declaration of Independence." },
      { question: "In what year was the first anniversary of independence celebrated in Philadelphia?", answer: 1777,
        note: "The celebration included bells, a parade and fireworks." },
      { question: "In what year did the Liberty Bell get the final crack that left it silent?", answer: 1846,
        note: "It is commonly said to have cracked while ringing for George Washington’s birthday." },
      { question: "In what year did Congress make July 4 a paid holiday for federal workers?", answer: 1938,
        note: "It had been an unpaid federal holiday since 1870." },
      { question: "In what year did Hawaii become the 50th US state?", answer: 1959,
        note: "That is why the flag’s 50th star was added the next year." }
    ] }
];
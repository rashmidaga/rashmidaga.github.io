// ---------------------------------------------------------------
// The library. Cover art and page counts come from Open Library.
//   cover  = Open Library cover id; the image is loaded from
//            https://covers.openlibrary.org/b/id/<cover>-M.jpg
//   pages  = drives how thick the book looks on the shelf
//   short  = optional shorter label for the spine; the full title still
//            shows when the cover opens
// To add a book: find it on openlibrary.org, take the cover id from
// the image URL, and add a row. A null cover just draws a plain spine.
// ---------------------------------------------------------------

export const read = [
  { title: "Before the Coffee Gets Cold", short: "Before the Coffee", author: "Toshikazu Kawaguchi", pages: 240, cover: 9334159, year: 2015 },
  { title: "Tales from the Cafe", author: "Toshikazu Kawaguchi", pages: 216, cover: 12198651, year: 2017 },
  { title: "The Song of Achilles", author: "Madeline Miller", pages: 385, cover: 7098465, year: 2011 },
  { title: "Pride and Prejudice", author: "Jane Austen", pages: 351, cover: 14348537, year: 1813 },
  { title: "Verity", author: "Colleen Hoover", pages: 343, cover: 8747160, year: 2018 },
  { title: "Little Women", author: "Louisa May Alcott", pages: 424, cover: 8775559, year: 1848 },
  { title: "David Copperfield", author: "Charles Dickens", pages: 742, cover: 1048892, year: 1800 },
  { title: "Heaven", author: "V.C. Andrews", pages: 440, cover: 14348580, year: 1985 },
  { title: "Flowers in the Attic", author: "V.C. Andrews", pages: 411, cover: 14598487, year: 1979 },
  { title: "A Walk to Remember", author: "Nicholas Sparks", pages: 240, cover: 229771, year: 1999 },
  { title: "Leap of Faith", author: "Danielle Steel", pages: 224, cover: 371493, year: 2001 },
  { title: "The Housemaid", author: "Freida McFadden", pages: 336, cover: 15105883, year: 2022 },
  { title: "The Midnight Library", author: "Matt Haig", pages: 304, cover: 10313767, year: 2020 },
  { title: "Normal People", author: "Sally Rooney", pages: 304, cover: 8794265, year: 2018 },
  { title: "Yellowface", author: "R. F. Kuang", pages: 331, cover: 13195421, year: 2023 },
  { title: "The Palace of Illusions", author: "Chitra Banerjee Divakaruni", pages: 372, cover: 2412074, year: 2008 },
  { title: "Fool Me Twice", author: "Meredith Duran", pages: 375, cover: 12455837, year: 2014 },
  { title: "Three Thousand Stitches", author: "Sudha Murti", pages: 256, cover: 13151850, year: 2017 },
  { title: "The Mother I Never Knew", author: "Sudha Murti", pages: 216, cover: 12767349, year: 2014 },
  { title: "Emma", author: "Jane Austen", pages: 457, cover: 9278312, year: 1815 },
  { title: "Sense and Sensibility", author: "Jane Austen", pages: 352, cover: 9278292, year: 1811 },
  { title: "Chesapeake Blue", author: "Nora Roberts", pages: 374, cover: 492757, year: 2002 },
  { title: "It Ends with Us", author: "Colleen Hoover", pages: 384, cover: 10473609, year: 2012 },
  { title: "It Starts with Us", author: "Colleen Hoover", pages: 352, cover: 12749873, year: 2022 },
  { title: "Killjoy", author: "Julie Garwood", pages: 448, cover: 210668, year: 2002 },
  { title: "Maybe Someday", author: "Colleen Hoover", pages: 560, cover: 9306435, year: 2014 },
  { title: "The Wish", author: "Nicholas Sparks", pages: 512, cover: 11984908, year: 2021 },
  { title: "Jewels of the Sun", author: "Nora Roberts", pages: 384, cover: 319069, year: 1999 },
  { title: "Becoming", author: "Michelle Obama", pages: 464, cover: 8824664, year: 2018 },
  { title: "The Zahir", author: "Paulo Coelho", pages: 371, cover: 10998270, year: 2006 },
  { title: "The Alchemist", author: "Paulo Coelho", cover: 11556106, year: 2010 },
  { title: "The Winner Stands Alone", author: "Paulo Coelho", cover: 6390303, year: 2008 },
  { title: "Ikigai", author: "Hector Garcia & Francesc Miralles", pages: 208, cover: 11300391, year: 2016 },
  { title: "Days at the Morisaki Bookshop", short: "Morisaki Bookshop", author: "Satoshi Yagisawa", pages: 160, cover: 13482084, year: 2022 },
]

export const tbr = [
  { title: "Girls Just Wanna Have Funds", short: "Girls Just Wanna", author: "Camilla Falkenberg", cover: 14390116, year: 2022 },
  { title: "The Boy, the Mole, the Fox and the Horse", short: "The Boy & the Mole", author: "Charlie Mackesy", pages: 128, cover: 10523448, year: 2019 },
  { title: "Circe", author: "Madeline Miller", pages: 404, cover: 8739376, year: 2018 },
  { title: "Friends That Invest", pages: 270, cover: null },
  { title: "Small Things Like These", author: "Claire Keegan", pages: 112, cover: 10507091, year: 2020 },
  { title: "1984", author: "George Orwell", pages: 328, cover: 8745958, year: 1949 },
  { title: "The Forty Rules of Love", author: "Elif Şafak", pages: 368, cover: 9078986, year: 2010 },
]

// Series live as one unit on the shelf. Clicking opens every volume.
//   volumes = the individual books; pages is the whole set combined
export const series = [
  {
    title: "Bride Quartet",
    author: "Nora Roberts",
    cover: 6028240,
    pages: 1515,
    volumes: [
    { title: "Vision in White", cover: 6028240, pages: 352, year: 2009 },
    { title: "Bed of Roses", cover: 6623418, pages: 414, year: 2009 },
    { title: "Savor the Moment", cover: 7246361, pages: 381, year: 2010 },
    { title: "Happy Ever After", cover: 6666627, pages: 368, year: 2010 },
    ],
  },
  {
    title: "Shiva Trilogy",
    author: "Amish Tripathi",
    cover: 11152324,
    pages: 1403,
    volumes: [
    { title: "The Immortals of Meluha", cover: 11152324, pages: 416, year: 2010 },
    { title: "The Secret of the Nagas", cover: 6917318, pages: 412, year: 2011 },
    { title: "The Oath of the Vayuputras", cover: 7258875, pages: 575, year: 2013 },
    ],
  },
  {
    title: "Harry Potter",
    author: "J.K. Rowling",
    cover: 15155833,
    pages: 3942,
    volumes: [
    { title: "Harry Potter and the Philosopher's Stone", cover: 15155833, pages: 302, year: 1997 },
    { title: "Harry Potter and the Chamber of Secrets", cover: 15158664, pages: 339, year: 1998 },
    { title: "Harry Potter and the Prisoner of Azkaban", cover: 10580435, pages: 416, year: 1999 },
    { title: "Harry Potter and the Goblet of Fire", cover: 12059372, pages: 672, year: 2000 },
    { title: "Harry Potter and the Order of the Phoenix", cover: 15158666, pages: 870, year: 2003 },
    { title: "Harry Potter and the Half-Blood Prince", cover: 10716273, pages: 640, year: 2005 },
    { title: "Harry Potter and the Deathly Hallows", cover: 15158660, pages: 703, year: 2007 },
    ],
  },
]

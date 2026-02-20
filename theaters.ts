export interface TheaterDetail {
  id: string;
  name: string;
  capacity: number;
  openedYear: number;
  address: string;
  historyBlurb: string;
  longestRunningShow: string;
  currentlyPlaying: string;
}

export const theaters: TheaterDetail[] = [
  {
    id: "lunt_fontanne",
    name: "Lunt-Fontanne Theatre",
    capacity: 1470,
    openedYear: 1910,
    address: "205 W 46th St, New York, NY 10036",
    historyBlurb: "The Lunt-Fontanne opened in 1910 as the Globe Theatre, named after Shakespeare's famed theatre in England. Designed by Carrere and Hastings for producer Charles B. Dillingham, the lavish theatre remained dark during much of the Depression and soon became a movie theatre. It was fully refurbished and returned to legitimate use in 1958 as the Lunt-Fontanne, named for married actors Alfred Lunt and Lynn Fontanne.",
    longestRunningShow: "Beauty and the Beast",
    currentlyPlaying: "Death Becomes Her"
  },
  {
    id: "walter_kerr",
    name: "Walter Kerr Theatre",
    capacity: 918,
    openedYear: 1921,
    address: "219 W 48th St, New York, NY 10036",
    historyBlurb: "The Walter Kerr Theatre opened as the Ritz in 1921, designed by Herbert J. Krapp for the Shuberts. Following decades of use as a broadcast studio and cinema, Jujamcyn Theatres purchased and restored the venue to legitimate use as the Walter Kerr, named for the New York theatre critic.",
    longestRunningShow: "Hadestown",
    currentlyPlaying: "Hadestown"
  },
  {
    id: "gershwin",
    name: "Gershwin Theatre",
    capacity: 1933,
    openedYear: 1972,
    address: "222 W 51st St, New York, NY 10019",
    historyBlurb: "The Gershwin Theatre opened in 1972, as the Uris, along with its smaller sister theatre, the Circle in the Square. Designed by Ralph Alswang, the Gershwin has a seating capacity of 1,933, making it the largest Broadway theatre. At the 1983 Tony Awards, the theatre was renamed the George Gershwin in honor of the composer.",
    longestRunningShow: "Wicked",
    currentlyPlaying: "Wicked"
  },
  {
    id: "minskoff",
    name: "Minskoff Theatre",
    capacity: 1696,
    openedYear: 1973,
    address: "1515 Broadway, New York, NY 10036",
    historyBlurb: "The Minskoff Theatre opened in 1973, designed by architects Kahn and Jacobs and named for owners Sam Minskoff and Sons. Situated in a high-rise building, the venue was innovative in its placement 35 feet above Broadway. Since 2006, the Minskoff has housed the transfer of the long-running Lion King.",
    longestRunningShow: "The Lion King",
    currentlyPlaying: "The Lion King"
  },
  {
    id: "richard_rogers",
    name: "Richard Rodgers Theatre",
    capacity: 1321,
    openedYear: 1925,
    address: "226 W 46th St, New York, NY 10036",
    historyBlurb: "The Rodgers opened, as Chanin's 46th Street, in 1925. Designed by Herbert J. Krapp for producers Irwin and Henry Chanin, the theatre's innovative, sloped orchestra level offers excellent views of the stage. In 1931 the theatre became known simply as the 46th Street. In 1990, the Nederlander Organization renamed the venue in honor of composer Richard Rodgers.",
    longestRunningShow: "Hamilton",
    currentlyPlaying: "Hamilton"
  },
  {
    id: "ambassador",
    name: "Ambassador Theatre",
    capacity: 1080,
    openedYear: 1921,
    address: "219 W 49th St, New York, NY 10023",
    historyBlurb: "The Ambassador opened in 1921 at 215 W. 49th Street, financed by the Shuberts. Designed by Herbert J. Krapp, the theatre's auditorium is unique in its diagonal orientation, designed to optimize limited square footage. Since 2003, the Ambassador has housed the 1996 revival of Chicago and its bevy of stars.",
    longestRunningShow: "As You Like It",
    currentlyPlaying: "Chicago"
  },
  {
    id: "neil_simon",
    name: "Neil Simon Theatre",
    capacity: 1380,
    openedYear: 1927,
    address: "250 W 52nd St, New York, NY 10019",
    historyBlurb: "The Neil Simon opened in 1927 as the Alvin, an amalgamated name for producers Alex Aaron and Vinton Freely. The Alvin stage hosted the star-making Broadway debuts of Ethel Merman and Liza Minnelli. In 1983, the theatre opened Neil Simon's Brighton Beach Memoirs and renamed the theatre in his honor.",
    longestRunningShow: "Hairspray",
    currentlyPlaying: "MJ The Musical"
  },
  {
    id: "bernard_b_jacobs",
    name: "Bernard B. Jacobs Theatre",
    capacity: 1036,
    openedYear: 1927,
    address: "242 W 45th St, New York, NY 10036",
    historyBlurb: "The Royale Theatre, designed by Herbert J. Krapp, opened January 11, 1927. In 1932, Broadway powerhouse producer John Golden leased the venue and renamed it for himself. Following his departure, the Shubert Organization purchased the theatre and briefly leased it to CBS Radio. In 1940 the theatre returned to legitimate theatre as the Royale Theatre. On May 9, 2005, the Shubert Organization renamed the theatre after long-time president Bernard B. Jacobs.",
    longestRunningShow: "Cactus Flower",
    currentlyPlaying: "The Outsiders"
  },
  {
    id: "longacre",
    name: "Longacre Theatre",
    capacity: 1045,
    openedYear: 1913,
    address: "220 W 48th St, New York, NY 10036",
    historyBlurb: "The Longacre opened in 1913, designed by Henry Herts for producer H. H. Frazee. The theatre takes its name from Longacre Square, the area since renamed Times Square in honor of its former tenant The New York Times. The Longacre survived a dark period during the Depression and a stint as a television studio in the 1950s, and it remains active today following a full renovation in 2007.",
    longestRunningShow: "Ain't Misbehavin'",
    currentlyPlaying: "Two Strangers (Carry a Cake Across New York)"
  },
  {
    id: "gerald_schoenfeld",
    name: "Gerald Schoenfeld Theatre",
    capacity: 1046,
    openedYear: 1917,
    address: "236 W 45th St, New York, NY 10036",
    historyBlurb: "The Schoenfeld Theatre opened as the Plymouth in 1917. Designed by Herbert J. Krapp, the Plymouth joined the Booth, Broadhurst and Shubert Theatres to solidify the Shubert family dominance on a full block of W. 44th and 45th Streets. In 2005, the theatre was renamed for Gerald Schoenfeld, the chairman of the Shubert Organization.",
    longestRunningShow: "Come From Away",
    currentlyPlaying: "Buena Vista Social Club"
  },
  {
    id: "sam_s_shubert",
    name: "Sam S. Shubert Theatre",
    capacity: 1435,
    openedYear: 1913,
    address: "225 W 44th St, New York, NY 10036",
    historyBlurb: "Producing team Lee and J.J. Shubert opened the Shubert Theatre, named for their late brother Sam, in 1913. Its rear pathway, intended as a fire exit and private loading zone, became known as Shubert Alley, a legendary Broadway thoroughfare and gathering place. The Shubert made history from 1975 to 1990 with A Chorus Line, whose 6,137-performance run became the longest-running Broadway show of the time.",
    longestRunningShow: "A Chorus Line",
    currentlyPlaying: "Hell's Kitchen"
  },
  {
    id: "james_earl_jones",
    name: "James Earl Jones Theatre",
    capacity: 1049,
    openedYear: 1912,
    address: "138 W 48th St, New York, NY 10036",
    historyBlurb: "Producer John Cort introduced the Cort Theatre in 1912, designed by Edward B. Corey and located east of Broadway on W. 48th Street. The Cort briefly housed \"The Merv Griffin Show\" between 1969 and 1972 before returning to legitimate theatre, and it later set a house record with 1,920 performances of the Stephen Schwartz musical The Magic Show. The Cort Theatre was renamed for Tony Award-winning actor James Earl Jones in 2022.",
    longestRunningShow: "The Magic Show",
    currentlyPlaying: "Liberation"
  },
  {
    id: "lyric",
    name: "Lyric Theatre",
    capacity: 1622,
    openedYear: 1998,
    address: "214 W 43rd St, New York, NY 10036",
    historyBlurb: "The Lyric Theatre opened as the Ford Center for the Performing Arts in 1998 as part of the extensive Times Square renewal project. The new facility combined restored elements of the condemned Lyric and Apollo Theatres that once inhabited the site. The venue was renamed the Hilton Theatre in 2005, the Foxwoods Theatre in 2010, and the Lyric Theatre in 2014.",
    longestRunningShow: "Harry Potter and the Cursed Child",
    currentlyPlaying: "Harry Potter and the Cursed Child"
  },
  {
    id: "marquis",
    name: "Marquis Theatre",
    capacity: 1602,
    openedYear: 1986,
    address: "1535 Broadway, New York, NY 10036",
    historyBlurb: "The Marquis Theatre, designed by John C. Portman, Jr., opened in the heart of Times Square in 1986. Its development forced the demolition of five theatre houses — the Astor, the original Helen Hayes, the Morosco, the Bijou, and the Gaiety — and faced protests and criticism. Nonetheless, the modern, high-tech theatre has become a Broadway favorite for musical productions.",
    longestRunningShow: "Me and My Girl",
    currentlyPlaying: "Stranger Things: The First Shadow"
  },
  {
    id: "broadway",
    name: "Broadway Theatre",
    capacity: 1738,
    openedYear: 1924,
    address: "1681 Broadway, New York, NY 10019",
    historyBlurb: "The present-day Broadway Theatre opened in 1924 as a movie theatre and vaudeville house known as B.S. Moss's Colony Theatre. In 1930, the venue became a legitimate house named the Broadway Theatre. Because of its large stage and seating capacity, the Broadway Theatre has remained a popular home for musicals, notably Funny Girl, the original Cabaret, and the first three years of the long-running Les Misérables.",
    longestRunningShow: "Les Misérables",
    currentlyPlaying: "The Great Gatsby"
  },
  {
    id: "circle_in_the_square",
    name: "Circle in the Square",
    capacity: 651,
    openedYear: 1972,
    address: "235 W 50th St, New York, NY 10019",
    historyBlurb: "Opened in 1972 in concurrence with the larger Uris Theatre (now named the Gershwin), the Circle in the Square Theatre was built for the off-Broadway company of the same name. The theatre, designed by architect Allen Sayles, is distinctive in its thrust stage and its intimate capacity of 650 seats. Their 2005 production of The 25th Annual Putnam County Spelling Bee set a house record with 1,136 performances.",
    longestRunningShow: "The 25th Annual Putnam County Spelling Bee",
    currentlyPlaying: "Just in Time"
  },
  {
    id: "imperial",
    name: "Imperial Theatre",
    capacity: 1424,
    openedYear: 1923,
    address: "249 W 45th St, New York, NY 10036",
    historyBlurb: "Built in 1923 under architect Herbert J. Krapp, the Imperial Theatre was designed specifically for musicals, and it became the fiftieth Shubert-owned theatre. In its long history, the Imperial has hosted a series of historic musicals, including 5,000 performances of the 16-year run of Les Miserables.",
    longestRunningShow: "Fiddler on the Roof",
    currentlyPlaying: "Chess"
  },
  {
    id: "al_hirschfeld",
    name: "Al Hirschfeld Theatre",
    capacity: 1302,
    openedYear: 1924,
    address: "302 W 45th St, New York, NY 10036",
    historyBlurb: "The Al Hirschfeld Theatre opened in 1924, as the Martin Beck Theatre, at 302 W. 45th Street. Designed by architect G. Albert Lansburgh, the large, grandiose venue premiered Bye Bye, Birdie and presented revivals of Kiss Me, Kate and Hair. The Martin Beck was renamed for celebrity caricaturist Al Hirschfeld in 2003.",
    longestRunningShow: "Moulin Rouge! The Musical",
    currentlyPlaying: "Moulin Rouge! The Musical"
  },
  {
    id: "new_amsterdam",
    name: "New Amsterdam Theatre",
    capacity: 1727,
    openedYear: 1903,
    address: "214 W 42nd St, New York, NY 10036",
    historyBlurb: "The New Amsterdam Theatre, unique in its Art Nouveau architecture, was erected in 1903 at 214 W. 42nd Street. Most notably, Florenz Ziegfeld began presenting his legendary Follies productions here in 1913. The New Amsterdam became a New York City landmark in 1982, but the theatre's interior was in poor condition from the building's damaged roof. Following a complete restoration by the Walt Disney Company, the theatre stands today as a designated New York City landmark.",
    longestRunningShow: "Aladdin",
    currentlyPlaying: "Aladdin"
  },
  {
    id: "john_golden",
    name: "John Golden Theatre",
    capacity: 787,
    openedYear: 1927,
    address: "252 W 45th St, New York, NY 10036",
    historyBlurb: "The John Golden Theatre opened in 1927 as the Theatre Masque, designed by Herbert J. Krapp for the Chanin brothers. Producer John Golden bought the venue in 1937 and named it after himself, making it the third Broadway house to bear his name. The theatre remains active today and set a house record with the 2,534-performance run of Avenue Q.",
    longestRunningShow: "Tobacco Road",
    currentlyPlaying: "Operation Mincemeat"
  },
  {
    id: "eugene_oneill",
    name: "Eugene O'Neill Theatre",
    capacity: 1047,
    openedYear: 1925,
    address: "230 W 49th St, New York, NY 10019",
    historyBlurb: "The O'Neill opened, as the Forrest Theatre, in 1925. Named for Edwin Forrest, one of America's first great classical actors, the theatre was produced by the Shuberts and designed by Herbert J. Krapp. Under new management, the venue became the Coronet Theatre in 1945. In 1959, it was renamed in honor of playwright Eugene O'Neill, who died six years prior.",
    longestRunningShow: "The Book of Mormon",
    currentlyPlaying: "The Book of Mormon"
  },
  {
    id: "stephen_sondheim",
    name: "Stephen Sondheim Theatre",
    capacity: 1026,
    openedYear: 1918,
    address: "124 W 43rd St, New York, NY 10036",
    historyBlurb: "The Sondheim Theatre opened in 1918, as Henry Miller's Theatre, at 124 W. 43rd Street. It was constructed by architect H.C. Ingalls and produced by Henry Miller. George Gershwin's first complete Broadway score, La, La, Lucille, premiered here in 1919. The venue showcased stars such as Noel Coward, Leslie Howard, Helen Hayes, and Ruth Chatterton. In 1929, R.C. Sherriff's Journey's End received its premiere, and Thornton Wilder's Our Town premiere.",
    longestRunningShow: "Cabaret",
    currentlyPlaying: "& Juliet"
  },
  {
    id: "lena_horne",
    name: "Lena Horne Theatre",
    capacity: 1045,
    openedYear: 1926,
    address: "256 W 47th St, New York, NY 10036",
    historyBlurb: "The Lena Horne Theatre opened in 1926, as the Mansfield Theatre, at 256 W. 47th Street. The theatre was designed by Herbert J. Krapp, funded by the Chanin brothers, and named for the late actor Richard Mansfield. The venue was renamed for New York Times theatre critic Brooks Atkinson in 1960 and for legendary performer Lena Horne in 2022.",
    longestRunningShow: "Rock of Ages",
    currentlyPlaying: "SIX: The Musical"
  },
  {
    id: "belasco",
    name: "Belasco Theatre",
    capacity: 1015,
    openedYear: 1907,
    address: "111 W 44th St, New York, NY 10036",
    historyBlurb: "Broadway legend David Belasco opened the Stuyvesant Theatre in 1907 and three years later, he renamed it after himself. Designed by architect George Keister and located at 111 W. 44th Street, the Belasco Theatre has outlasted dozens of its contemporaries, and actors and crew say the ghost of David Belasco visits his namesake theater to this day.",
    longestRunningShow: "Girl From the North Country",
    currentlyPlaying: "Maybe Happy Ending"
  },
  {
    id: "studio_54",
    name: "Studio 54",
    capacity: 998,
    openedYear: 1927,
    address: "254 W 54th St, New York, NY 10019",
    historyBlurb: "Studio 54 opened as the Gallo Opera Theatre in 1927. The venue housed Antoinette Perry in Sophocles' Electra. It was transformed into the famed disco Studio 54 in 1977 and later restored and returned to legitimate theatre in the late 1990s. The theatre currently stands as Studio 54, operated by the Roundabout Theatre.",
    longestRunningShow: "La Bohème",
    currentlyPlaying: "Oedipus"
  },
  {
    id: "vivian_beaumont",
    name: "Vivian Beaumont Theater",
    capacity: 1069,
    openedYear: 1965,
    address: "150 W 65th St, New York, NY 10023",
    historyBlurb: "The Vivian Beaumont Theater opened in the Lincoln Center complex in 1965, designed by Jo Mielziner and Eero Saarinen and named for the donor who contributed to its creation. Located on Manhattan's Upper West Side, it is the only Broadway theatre situated outside of the Times Square district.",
    longestRunningShow: "Contact",
    currentlyPlaying: "Ragtime"
  },
  {
    id: "lyceum",
    name: "Lyceum Theatre",
    capacity: 891,
    openedYear: 1903,
    address: "149 W 45th St, New York, NY 10036",
    historyBlurb: "Impresario Daniel Frohman opened the Lyceum in 1903, calling it the New Lyceum to distinguish it from the old one he once operated on the now-renamed Fourth Avenue. Designed by architects Herts and Tallant, the theatre stands today at 149 W. 45th Street.",
    longestRunningShow: "Born Yesterday",
    currentlyPlaying: "Oh, Mary!"
  },
  {
    id: "nederlander",
    name: "Nederlander Theatre",
    capacity: 1168,
    openedYear: 1921,
    address: "208 W 41st St, New York, NY 10036",
    historyBlurb: "The Nederlander Theatre opened as the National in 1921. Financed by theatre agent Walter C. Jordan and designed by William Neil Smith, the National soon became the southernmost Broadway theatre as other nearby venues faced demolition. In 1959 impresario Billy Rose purchased and renamed the theatre for himself. In 1978 the Nederlander Organization purchased and refurbished it, renaming it the Trafalgar. Two years later it was renamed in honor of founder David T. Nederlander.",
    longestRunningShow: "Billy the Kid",
    currentlyPlaying: "All Out: Comedy About Ambition"
  },
  {
    id: "samuel_j_friedman",
    name: "Samuel J. Friedman Theatre",
    capacity: 637,
    openedYear: 1925,
    address: "261 W 47th St, New York, NY 10036",
    historyBlurb: "The Friedman opened as the Biltmore in 1925, designed by Herbert J. Krapp and produced by the Chanins. It premiered the comedies The Heiress, My Sister Eileen, and Barefoot in the Park. Legendary rock musical Hair debuted in 1968. The empty Biltmore Theatre fell into disrepair in the late 1980s, plagued by vandals, arsonists, and looters. In 2001, the Manhattan Theatre Club purchased and fully restored the theatre, and it was renamed for press agent Samuel J. Friedman in 2008.",
    longestRunningShow: "Injunction Granted",
    currentlyPlaying: "Bug"
  },
  {
    id: "helen_hayes",
    name: "Helen Hayes Theater",
    capacity: 583,
    openedYear: 1912,
    address: "240 W 44th St, New York, NY 10036",
    historyBlurb: "The Helen Hayes opened in 1912 as the Little Theatre, designed by Ingalls & Hoffman for producer Winthrop Ames. Intimately sized with just 299 seats, it was later expanded to seat 597, though it remains the smallest Broadway theatre. In 1983, the theatre was renamed the Helen Hayes, a tribute to the actress and the original Helen Hayes Theatre that was demolished the year prior.",
    longestRunningShow: "Gemini",
    currentlyPlaying: "Marjorie Prime"
  }
];

// Helper function to get theater by ID
export const getTheaterById = (id: string): TheaterDetail | undefined => {
  return theaters.find(theater => theater.id === id);
};

// Helper function to get theater by name (partial match)
export const getTheaterByName = (name: string): TheaterDetail | undefined => {
  const normalizedName = name.toLowerCase();
  return theaters.find(theater => 
    theater.name.toLowerCase().includes(normalizedName) ||
    normalizedName.includes(theater.name.toLowerCase())
  );
};

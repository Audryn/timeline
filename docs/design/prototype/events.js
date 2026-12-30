// Fictional sample. Decimal years are layout positions, not parsed or stored dates.
const bands = {
  Relationships: ["#ffca50", "people"],
  Homes: ["#94bf70", "home"],
  Schooling: ["#40add8", "school"],
  Employment: ["#9789ff", "work"],
  Travel: ["#ff991c", "trip"],
  Moments: ["#31d5cd", "star"],
  Memories: ["#df6ee9", "memory"],
  Other: ["#ff676e", "star"],
  Undated: ["#2682ef", "memory"],
};

const events = [];
function add(type, id, start, end, when, title, place, story, within = []) {
  events.push({ type, id, start, end, when, title, place, story, within });
}

add("Relationships", "birth", 1946.92, null, "Dec 1, 1946", "Nora is born!", "Maple Bay", "The first snow of the season fell on the day Nora came home.");
add("Relationships", "sister", 1952.31, null, "Apr 1952", "A little sister", "Maple Bay", "Nora picked out a yellow blanket for her new sister.");
add("Relationships", "met", 1961.6, null, "Summer 1961", "Met Kit", "Harbor Point", "We took turns rowing out to the island.", ["harbor"]);
for (const [index, name] of ["Lou", "Tess", "Max", "Bo", "Ada", "Rue", "Ari", "Sam", "Rae"].entries()) {
  add("Relationships", `friend${index}`, 1963 + (index + 4) / 12, null,
    `${["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][index]} 1963`, `Met ${name}`, "Juniper Arts Club",
    `${name} joined the club in our first year. We put on a show in the old station.`, ["juniper"]);
}
add("Relationships", "alex", 1965.8, null, "Oct 1965", "Met Alex at college", "Bell Harbor", "We both reached for the last copy of the student paper.", ["college"]);
add("Relationships", "wedding", 1967.5, null, "Jul 1967", "A garden wedding", "Bell Harbor", "Guests brought flowers from their gardens. The whole street came to dance.", ["bell", "alex"]);
add("Relationships", "twins", 1974.4, null, "May 1974", "The twins arrive", "Port Willow", "Suddenly we needed two of everything.");
add("Relationships", "reunion", 1985.6, null, "Aug 1985", "Family reunion", "Maple Bay", "Four generations gathered at the old boathouse.");

add("Homes", "maple", 1946.45, 1959, "1946 – 1959", "Maple Bay", "North Shore", "Our blue house overlooked the ferry landing.");
add("Homes", "harbor", 1959, 1962.25, "1959 – Spring 1962", "Harbor Point", "North Shore", "The flat above a bakery always smelled of cinnamon.");
add("Homes", "hill", 1962.25, 1964.25, "Spring 1962 – Mar 1964", "Juniper Hill", "West County", "We lived at the top of a long winding road.");
add("Homes", "bell", 1964.25, 1968, "Apr 1964 – Dec 1967", "Bell Harbor", "South Coast", "A little cottage with a big garden.");
add("Homes", "willow", 1968, 1978.5, "1968 – 1978", "Port Willow", "South Coast", "We fixed up the porch one summer at a time.");
add("Homes", "garden", 1978.5, 1991, "1978 – 1991", "Garden Heights", "North Shore", "Our first house with space for a studio.");

add("Schooling", "primary", 1952.7, 1959, "1952 – 1959", "Meadow Elementary", "Maple Bay", "The school had two classrooms and a tiny library.", ["maple"]);
add("Schooling", "middle", 1959, 1962.25, "1959 – Spring 1962", "Harbor Middle School", "Harbor Point", "I learned to develop photographs in the school darkroom.");
add("Schooling", "juniper", 1962.25, 1964.25, "Spring 1962 – Mar 1964", "Juniper High", "Juniper Hill", "We started a theatre group in our first term.", ["hill"]);
add("Schooling", "senior", 1964.25, 1965.52, "Apr 1964 – Jun 1965", "Bell Harbor High", "Bell Harbor", "My final year at school.", ["bell"]);
add("Schooling", "college", 1965.6, 1968, "1965 – 1968", "Westport College", "Bell Harbor", "I studied design and worked on the student paper.");
add("Schooling", "classes", 1979, 1982, "1979 – 1982", "Evening classes", "Garden Heights", "A return to the darkroom.");
add("Employment", "press", 1966, 1972.83, "Jan 1966 – Oct 1972", "The Gazette", "Bell Harbor", "My first newsroom job was laying out the weekend section.");
add("Employment", "studio", 1973, 1981, "1973 – 1981", "Harbor Studio", "Port Willow", "We made posters, programs and the occasional record sleeve.");
add("Employment", "editor", 1982, 1991, "1982 – 1991", "Picture editor", "Garden Heights", "I started a weekly photo essay.");
add("Travel", "trip", 1965.3, null, "Apr 1965", "Senior trip", "Boston", "Three days of walking, sketching and getting lost.", ["senior"]);
add("Travel", "boat", 1965.3, null, "Apr 1965", "Harbor cruise", "Boston", "The captain let us take a turn at the wheel.", ["trip"]);
add("Travel", "rail", 1971.46, 1971.62, "Jun – Aug 1971", "By rail", "Northern coast", "We followed the coast by train.");
add("Travel", "return", 1985.58, null, "Aug 1985", "Back to the bay", "Maple Bay", "The cousins booked the entire ferry.", ["reunion"]);
add("Moments", "bike", 1955.3, null, "1955", "First solo ride", "Maple Bay", "I only realized Dad had let go when I heard him cheering.", ["maple"]);
add("Moments", "award", 1970.2, null, "1970", "First photo prize", "Bell Harbor", "The winning photo was of the winter ferry.", ["press"]);
add("Memories", "rain", 1967.5, null, "Jul 1967", "Dancing in the rain", "Bell Harbor", "Nobody wanted to go inside when the rain started.", ["wedding"]);
add("Memories", "cake", null, null, "Undated", "The leaning cake", "", "A stack of books under one table leg saved the cake.", ["wedding"]);
add("Memories", "ferry", null, null, "Undated", "The ferry whistle", "", "Even now it reminds me of being home.");
add("Memories", "toast", null, null, "Undated", "Toast by the fire", "", "Cinnamon sugar and bread toasted on a long fork.");
add("Other", "camera", 1960.5, null, "1960", "My first camera", "Harbor Point", "A secondhand camera in a worn leather case.");

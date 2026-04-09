const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

let statesArray = [
  { id: 1, name: "Alabama", live: false },
  { id: 2, name: "Alaska", live: false },
  { id: 3, name: "Arizona", live: false },
  { id: 4, name: "Arkansas", live: false },
  { id: 5, name: "California", live: false },
  { id: 6, name: "Colorado", live: false },
  { id: 7, name: "Connecticut", live: false },
  { id: 8, name: "Delaware", live: false },
  { id: 9, name: "Florida", live: false },
  { id: 10, name: "Georgia", live: false },
  { id: 11, name: "Hawaii", live: false },
  { id: 12, name: "Idaho", live: false },
  { id: 13, name: "Illinois", live: false },
  { id: 14, name: "Indiana", live: false },
  { id: 15, name: "Iowa", live: false },
  { id: 16, name: "Kansas", live: false },
  { id: 17, name: "Kentucky", live: false },
  { id: 18, name: "Louisiana", live: false },
  { id: 19, name: "Maine", live: false },
  { id: 20, name: "Maryland", live: false },
  { id: 21, name: "Massachusetts", live: false },
  { id: 22, name: "Michigan", live: false },
  { id: 23, name: "Minnesota", live: false },
  { id: 24, name: "Mississippi", live: false },
  { id: 25, name: "Missouri", live: false },
  { id: 26, name: "Montana", live: false },
  { id: 27, name: "Nebraska", live: false },
  { id: 28, name: "Nevada", live: false },
  { id: 29, name: "New Hampshire", live: false },
  { id: 30, name: "New Jersey", live: false },
  { id: 31, name: "New Mexico", live: false },
  { id: 32, name: "New York", live: false },
  { id: 33, name: "North Carolina", live: false },
  { id: 34, name: "North Dakota", live: false },
  { id: 35, name: "Ohio", live: false },
  { id: 36, name: "Oklahoma", live: false },
  { id: 37, name: "Oregon", live: false },
  { id: 38, name: "Pennsylvania", live: false },
  { id: 39, name: "Rhode Island", live: false },
  { id: 40, name: "South Carolina", live: false },
  { id: 41, name: "South Dakota", live: false },
  { id: 42, name: "Tennessee", live: true },
  { id: 43, name: "Texas", live: false },
  { id: 44, name: "Utah", live: false },
  { id: 45, name: "Vermont", live: false },
  { id: 46, name: "Virginia", live: false },
  { id: 47, name: "Washington", live: false },
  { id: 48, name: "West Virginia", live: false },
  { id: 49, name: "Wisconsin", live: false },
  { id: 50, name: "Wyoming", live: false },
];
let citiesArray = [
  { id: 1, stateId: 1, name: "Birmingham", live: false },
  { id: 2, stateId: 1, name: "Montgomery", live: false },
  { id: 3, stateId: 1, name: "Mobile", live: false },
  { id: 4, stateId: 1, name: "Huntsville", live: false },

  { id: 6, stateId: 2, name: "Anchorage", live: false },
  { id: 7, stateId: 2, name: "Fairbanks", live: false },
  { id: 8, stateId: 2, name: "Juneau", live: false },
  { id: 9, stateId: 2, name: "Sitka", live: false },

  { id: 10, stateId: 3, name: "Phoenix", live: false },
  { id: 11, stateId: 3, name: "Tucson", live: false },
  { id: 12, stateId: 3, name: "Mesa", live: false },
  { id: 13, stateId: 3, name: "Chandler", live: false },

  { id: 14, stateId: 4, name: "Little Rock", live: false },
  { id: 15, stateId: 4, name: "Fort Smith", live: false },
  { id: 16, stateId: 4, name: "Fayetteville", live: false },
  { id: 17, stateId: 4, name: "Springdale", live: false },

  { id: 18, stateId: 5, name: "Los Angeles", live: false },
  { id: 19, stateId: 5, name: "San Diego", live: false },
  { id: 20, stateId: 5, name: "San Jose", live: false },
  { id: 21, stateId: 5, name: "San Francisco", live: false },

  { id: 22, stateId: 6, name: "Denver", live: false },
  { id: 23, stateId: 6, name: "Colorado Springs", live: false },
  { id: 24, stateId: 6, name: "Pueblo", live: false },
  { id: 25, stateId: 6, name: "Fort Collins", live: false },

  { id: 26, stateId: 7, name: "Bridgeport", live: false },
  { id: 27, stateId: 7, name: "New Haven", live: false },
  { id: 28, stateId: 7, name: "Stamford", live: false },
  { id: 29, stateId: 7, name: "Hartford", live: false },

  { id: 30, stateId: 8, name: "Wilmington", live: false },
  { id: 31, stateId: 8, name: "Dover", live: false },
  { id: 32, stateId: 8, name: "Newark", live: false },
  { id: 33, stateId: 8, name: "Middletown", live: false },

  { id: 34, stateId: 9, name: "Jacksonville", live: false },
  { id: 35, stateId: 9, name: "Miami", live: false },
  { id: 36, stateId: 9, name: "Tampa", live: false },
  { id: 37, stateId: 9, name: "Orlando", live: false },

  { id: 38, stateId: 10, name: "Atlanta", live: false },
  { id: 39, stateId: 10, name: "Augusta", live: false },
  { id: 40, stateId: 10, name: "Columbus", live: false },
  { id: 41, stateId: 10, name: "Savannah", live: false },

  { id: 42, stateId: 11, name: "Honolulu", live: false },
  { id: 44, stateId: 11, name: "Hilo", live: false },
  { id: 45, stateId: 11, name: "Kailua", live: false },
  { id: 43, stateId: 11, name: "Kapolei", live: false },

  { id: 46, stateId: 12, name: "Boise", live: false },
  { id: 47, stateId: 12, name: "Meridian", live: false },
  { id: 48, stateId: 12, name: "Nampa", live: false },
  { id: 49, stateId: 12, name: "Idaho Falls", live: false },

  { id: 50, stateId: 13, name: "Chicago", live: false },
  { id: 51, stateId: 13, name: "Aurora", live: false },
  { id: 52, stateId: 13, name: "Rockford", live: false },
  { id: 53, stateId: 13, name: "Joliet", live: false },

  { id: 54, stateId: 14, name: "Indianapolis", live: false },
  { id: 55, stateId: 14, name: "Fort Wayne", live: false },
  { id: 56, stateId: 14, name: "Evansville", live: false },
  { id: 57, stateId: 14, name: "South Bend", live: false },

  { id: 58, stateId: 15, name: "Des Moines", live: false },
  { id: 59, stateId: 15, name: "Cedar Rapids", live: false },
  { id: 60, stateId: 15, name: "Davenport", live: false },
  { id: 61, stateId: 15, name: "Sioux City", live: false },

  { id: 62, stateId: 16, name: "Wichita", live: false },
  { id: 63, stateId: 16, name: "Overland Park", live: false },
  { id: 64, stateId: 16, name: "Kansas City", live: false },
  { id: 65, stateId: 16, name: "Topeka", live: false },

  { id: 66, stateId: 17, name: "Louisville", live: false },
  { id: 67, stateId: 17, name: "Lexington", live: false },
  { id: 68, stateId: 17, name: "Bowling Green", live: false },
  { id: 69, stateId: 17, name: "Owensboro", live: false },

  { id: 70, stateId: 18, name: "New Orleans", live: false },
  { id: 71, stateId: 18, name: "Baton Rouge", live: false },
  { id: 72, stateId: 18, name: "Shreveport", live: false },
  { id: 73, stateId: 18, name: "Lafayette", live: false },

  { id: 74, stateId: 19, name: "Portland", live: false },
  { id: 75, stateId: 19, name: "Lewiston", live: false },
  { id: 76, stateId: 19, name: "Bangor", live: false },
  { id: 77, stateId: 19, name: "South Portland", live: false },

  { id: 78, stateId: 20, name: "Baltimore", live: false },
  { id: 79, stateId: 20, name: "Frederick", live: false },
  { id: 80, stateId: 20, name: "Rockville", live: false },
  { id: 81, stateId: 20, name: "Gaithersburg", live: false },

  { id: 82, stateId: 21, name: "Boston", live: false },
  { id: 83, stateId: 21, name: "Worcester", live: false },
  { id: 84, stateId: 21, name: "Springfield", live: false },
  { id: 85, stateId: 21, name: "Lowell", live: false },

  { id: 86, stateId: 22, name: "Detroit", live: false },
  { id: 87, stateId: 22, name: "Grand Rapids", live: false },
  { id: 88, stateId: 22, name: "Warren", live: false },
  { id: 89, stateId: 22, name: "Sterling Heights", live: false },

  { id: 90, stateId: 23, name: "Minneapolis", live: false },
  { id: 91, stateId: 23, name: "St. Paul", live: false },
  { id: 92, stateId: 23, name: "Rochester", live: false },
  { id: 93, stateId: 23, name: "Duluth", live: false },

  { id: 94, stateId: 24, name: "Jackson", live: false },
  { id: 95, stateId: 24, name: "Gulfport", live: false },
  { id: 96, stateId: 24, name: "Southaven", live: false },
  { id: 97, stateId: 24, name: "Hattiesburg", live: false },

  { id: 98, stateId: 25, name: "Kansas City", live: false },
  { id: 99, stateId: 25, name: "St. Louis", live: false },
  { id: 100, stateId: 25, name: "Springfield", live: false },
  { id: 101, stateId: 25, name: "Independence", live: false },

  { id: 102, stateId: 26, name: "Billings", live: false },
  { id: 103, stateId: 26, name: "Missoula", live: false },
  { id: 104, stateId: 26, name: "Great Falls", live: false },
  { id: 105, stateId: 26, name: "Bozeman", live: false },

  { id: 106, stateId: 27, name: "Omaha", live: false },
  { id: 107, stateId: 27, name: "Lincoln", live: false },
  { id: 108, stateId: 27, name: "Bellevue", live: false },
  { id: 109, stateId: 27, name: "Grand Island", live: false },

  { id: 110, stateId: 28, name: "Las Vegas", live: false },
  { id: 111, stateId: 28, name: "Henderson", live: false },
  { id: 112, stateId: 28, name: "Reno", live: false },
  { id: 113, stateId: 28, name: "North Las Vegas", live: false },

  { id: 114, stateId: 29, name: "Manchester", live: false },
  { id: 115, stateId: 29, name: "Nashua", live: false },
  { id: 116, stateId: 29, name: "Concord", live: false },
  { id: 117, stateId: 29, name: "Dover", live: false },

  { id: 118, stateId: 30, name: "Newark", live: false },
  { id: 119, stateId: 30, name: "Jersey City", live: false },
  { id: 120, stateId: 30, name: "Paterson", live: false },
  { id: 121, stateId: 30, name: "Elizabeth", live: false },

  { id: 122, stateId: 31, name: "Albuquerque", live: false },
  { id: 123, stateId: 31, name: "Las Cruces", live: false },
  { id: 124, stateId: 31, name: "Rio Rancho", live: false },
  { id: 125, stateId: 31, name: "Santa Fe", live: false },

  { id: 126, stateId: 32, name: "New York City", live: false },
  { id: 127, stateId: 32, name: "Buffalo", live: false },
  { id: 128, stateId: 32, name: "Rochester", live: false },
  { id: 129, stateId: 32, name: "Yonkers", live: false },

  { id: 130, stateId: 33, name: "Charlotte", live: false },
  { id: 131, stateId: 33, name: "Raleigh", live: false },
  { id: 132, stateId: 33, name: "Greensboro", live: false },
  { id: 133, stateId: 33, name: "Durham", live: false },

  { id: 134, stateId: 34, name: "Fargo", live: false },
  { id: 135, stateId: 34, name: "Bismarck", live: false },
  { id: 136, stateId: 34, name: "Grand Forks", live: false },
  { id: 137, stateId: 34, name: "Minot", live: false },

  { id: 138, stateId: 35, name: "Columbus", live: false },
  { id: 139, stateId: 35, name: "Cleveland", live: false },
  { id: 140, stateId: 35, name: "Cincinnati", live: false },
  { id: 141, stateId: 35, name: "Toledo", live: false },

  { id: 142, stateId: 36, name: "Oklahoma City", live: false },
  { id: 143, stateId: 36, name: "Tulsa", live: false },
  { id: 144, stateId: 36, name: "Norman", live: false },
  { id: 145, stateId: 36, name: "Broken Arrow", live: false },

  { id: 146, stateId: 37, name: "Portland", live: false },
  { id: 148, stateId: 37, name: "Eugene", live: false },
  { id: 147, stateId: 37, name: "Salem", live: false },
  { id: 149, stateId: 37, name: "Gresham", live: false },

  { id: 150, stateId: 38, name: "Philadelphia", live: false },
  { id: 151, stateId: 38, name: "Pittsburgh", live: false },
  { id: 152, stateId: 38, name: "Allentown", live: false },
  { id: 153, stateId: 38, name: "Erie", live: false },

  { id: 154, stateId: 39, name: "Providence", live: false },
  { id: 155, stateId: 39, name: "Warwick", live: false },
  { id: 156, stateId: 39, name: "Cranston", live: false },
  { id: 157, stateId: 39, name: "Pawtucket", live: false },

  { id: 158, stateId: 40, name: "Columbia", live: false },
  { id: 159, stateId: 40, name: "Charleston", live: false },
  { id: 160, stateId: 40, name: "North Charleston", live: false },
  { id: 161, stateId: 40, name: "Mount Pleasant", live: false },

  { id: 162, stateId: 41, name: "Sioux Falls", live: false },
  { id: 163, stateId: 41, name: "Rapid City", live: false },
  { id: 164, stateId: 41, name: "Aberdeen", live: false },
  { id: 165, stateId: 41, name: "Brookings", live: false },

  { id: 167, stateId: 42, name: "Memphis", live: true },
  { id: 166, stateId: 42, name: "Nashville", live: true },
  { id: 168, stateId: 42, name: "Knoxville", live: true },
  { id: 169, stateId: 42, name: "Chattanooga", live: true },

  { id: 170, stateId: 43, name: "Houston", live: false },
  { id: 171, stateId: 43, name: "San Antonio", live: false },
  { id: 172, stateId: 43, name: "Dallas-Fort Worth", live: false },
  { id: 173, stateId: 43, name: "Austin", live: false },

  { id: 174, stateId: 44, name: "Salt Lake City", live: false },
  { id: 175, stateId: 44, name: "West Valley City", live: false },
  { id: 176, stateId: 44, name: "Provo", live: false },
  { id: 177, stateId: 44, name: "West Jordan", live: false },

  { id: 178, stateId: 45, name: "Burlington", live: false },
  { id: 179, stateId: 45, name: "South Burlington", live: false },
  { id: 180, stateId: 45, name: "Rutland", live: false },
  { id: 181, stateId: 45, name: "Barre", live: false },

  { id: 182, stateId: 46, name: "Virginia Beach", live: false },
  { id: 183, stateId: 46, name: "Norfolk", live: false },
  { id: 184, stateId: 46, name: "Chesapeake", live: false },
  { id: 185, stateId: 46, name: "Richmond", live: false },

  { id: 186, stateId: 47, name: "Seattle", live: false },
  { id: 187, stateId: 47, name: "Spokane", live: false },
  { id: 188, stateId: 47, name: "Tacoma", live: false },
  { id: 189, stateId: 47, name: "Vancouver", live: false },

  { id: 190, stateId: 48, name: "Charleston", live: false },
  { id: 191, stateId: 48, name: "Huntington", live: false },
  { id: 193, stateId: 48, name: "Parkersburg", live: false },
  { id: 192, stateId: 48, name: "Morgantown", live: false },

  { id: 194, stateId: 49, name: "Milwaukee", live: false },
  { id: 195, stateId: 49, name: "Madison", live: false },
  { id: 196, stateId: 49, name: "Green Bay", live: false },
  { id: 197, stateId: 49, name: "Kenosha", live: false },

  { id: 198, stateId: 50, name: "Cheyenne", live: false },
  { id: 199, stateId: 50, name: "Casper", live: false },
  { id: 200, stateId: 50, name: "Laramie", live: false },
  { id: 201, stateId: 50, name: "Gillette", live: false },
];

async function main() {
  await prisma.state.createMany({
    data: statesArray,
    skipDuplicates: true,
  });
  await prisma.city.createMany({
    data: citiesArray,
    skipDuplicates: true,
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

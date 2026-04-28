function convertData(data) {
  //Your code here
}

function calculateTotalPoint(data) {
  let listReward = [
    { name: "Rocket", point: 100 },
    { name: "Chocolate", point: 200 },
    { name: "Ferrari", point: 500 },
    { name: "Heart", point: 50 },
    { name: "Diamond", point: 150 },
    { name: "Star", point: 25 },
  ];
  //Your code here
}

function viewTime(data) {
  //Your code here
}

function tiktokRank(data) {
  //Your code here
}

// TEST CASE
console.log(tiktokRank([])); // [];
console.log(tiktokRank()); // Insert data

let data1 = [
  {
    song: "Papi Chulo",
    user: "Chikakiku",
    viewers: 720,
    rewards: [
      ["Rocket", 11],
      ["Chocolate", 13],
      ["Ferrari", 1],
    ],
  },
  {
    song: "Saranghae",
    user: "Lisa Stream",
    viewers: 1400,
    rewards: [
      ["Diamond", 9],
      ["Heart", 20],
      ["Ferrari", 7],
      ["Star", 30],
    ],
  },
  {
    song: "Mipan Zuzuzu",
    user: "Mr Jack",
    viewers: 32,
    rewards: [
      ["Diamond", 1],
      ["Star", 5],
    ],
  },
  {
    song: "Savage Megan",
    user: "12yes",
    viewers: 980,
    rewards: [
      ["Star", 6],
      ["Diamond", 3],
      ["Rocket", 5],
      ["Heart", 2],
      ["Ferrari", 1],
      ["Chocolate", 4],
    ],
  },
  {
    song: "Lottery",
    user: "dj_cuap",
    viewers: 1240,
    rewards: [
      ["Star", 30],
      ["Heart", 10],
      ["Chocolate", 2],
      ["Ferrari", 4],
    ],
  },
  {
    song: "Roses",
    user: "Dior777",
    viewers: 560,
    rewards: [
      ["Rocket", 3],
      ["Star", 10],
      ["Diamond", 5],
      ["Heart", 4],
    ],
  },
];

console.log(tiktokRank(data1));
/*
{
  Gold: [ 'Chikakiku', '12yes', 'dj_cuap' ],
  Platinum: [ 'Lisa Stream' ],
  Bronze: [ 'Mr Jack', 'Dior777' ]
}
*/

let data2 = [
  {
    song: "Papi Chulo",
    user: "Chikakiku",
    viewers: 720,
    rewards: [
      ["Rocket", 11],
      ["Chocolate", 13],
      ["Diamond", 1],
      ["Ferrari", 1],
    ],
  },
  {
    song: "Saranghae",
    user: "Lisa Stream",
    viewers: 1400,
    rewards: [
      ["Diamond", 9],
      ["Heart", 20],
      ["Ferrari", 7],
      ["Star", 30],
    ],
  },
  {
    song: "Mipan Zuzuzu",
    user: "Mr Jack",
    viewers: 740,
    rewards: [
      ["Diamond", 1],
      ["Star", 5],
      ["Ferrari", 4],
      ["Heart", 15],
    ],
  },
  {
    song: "Savage Megan",
    user: "12yes",
    viewers: 1380,
    rewards: [
      ["Star", 6],
      ["Diamond", 15],
      ["Rocket", 5],
      ["Heart", 2],
      ["Ferrari", 4],
      ["Chocolate", 4],
    ],
  },
  {
    song: "Lottery",
    user: "dj_cuap",
    viewers: 1240,
    rewards: [
      ["Star", 30],
      ["Heart", 10],
      ["Chocolate", 2],
      ["Ferrari", 4],
    ],
  },
  {
    song: "Roses",
    user: "Dior777",
    viewers: 860,
    rewards: [
      ["Rocket", 3],
      ["Star", 10],
      ["Diamond", 5],
      ["Heart", 4],
      ["Ferrari", 2],
    ],
  },
];

console.log(tiktokRank(data2));
/*
{
  Gold: [ 'Chikakiku', 'Mr Jack', 'dj_cuap', 'Dior777' ],
  Platinum: [ 'Lisa Stream', '12yes' ]
}
*/

let data3 = [
  {
    song: "Papi Chulo",
    user: "Chikakiku",
    viewers: 100,
    rewards: [
      ["Rocket", 11],
      ["Chocolate", 13],
      ["Ferrari", 1],
    ],
  },
  {
    song: "Saranghae",
    user: "Lisa Stream",
    viewers: 140,
    rewards: [
      ["Diamond", 9],
      ["Heart", 20],
      ["Ferrari", 7],
      ["Star", 30],
    ],
  },
  {
    song: "Mipan Zuzuzu",
    user: "Mr Jack",
    viewers: 120,
    rewards: [
      ["Diamond", 1],
      ["Star", 5],
    ],
  },
  {
    song: "Savage Megan",
    user: "12yes",
    viewers: 80,
    rewards: [
      ["Star", 6],
      ["Diamond", 3],
      ["Rocket", 5],
      ["Heart", 2],
      ["Ferrari", 1],
      ["Chocolate", 4],
    ],
  },
  {
    song: "Lottery",
    user: "dj_cuap",
    viewers: 160,
    rewards: [
      ["Star", 30],
      ["Heart", 10],
      ["Chocolate", 2],
      ["Ferrari", 4],
    ],
  },
  {
    song: "Roses",
    user: "Dior777",
    viewers: 60,
    rewards: [
      ["Rocket", 3],
      ["Star", 10],
      ["Diamond", 5],
      ["Heart", 4],
    ],
  },
];

console.log(tiktokRank(data3));
/*
{
  Bronze: [
    'Chikakiku',
    'Lisa Stream',
    'Mr Jack',
    '12yes',
    'dj_cuap',
    'Dior777'
  ]
}
*/

module.exports = {
  convertData,
  calculateTotalPoint,
  viewTime,
  tiktokRank,
};

function convertData(data) {
  //Your code here
  let penampung  =[];
  let i = 0;
  while(i < data.length){
    let dataArray = data[i]
    // console.log(dataArray);
    // let key = Object.keys(dataArray)
    let penampung2 =[]
    let j = 0;
    while(j < dataArray.rewards.length){

      let isiReward = dataArray.rewards[j]

      let k = 0;
      while(k < isiReward.length){
        let isiArrayRe = isiReward[k]
      penampung2.push(isiArrayRe)
        k++
      }
    // console.log(dataArray.rewards[j]);

   
      j++
    }
    penampung.push(penampung2)
    i++
  }
return  penampung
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
  let penampung = []
  let i =0;
  while(i < data.length){

    let arrCalculate = data[i]
    let result =0

    let j = 0;
    while(j < arrCalculate.length){

     

      let k = 0;
      while(k < listReward.length){

        let objLReward = listReward[k]

        if(arrCalculate[j] === objLReward.name){
          result += objLReward.point * arrCalculate[j+1]
         
        }
        k++
      }
      j+=2
      
    }
    i++
    penampung.push(result)
    result = 0
  }
  return penampung
}


function viewTime(data) {
  //Your code here
  let penampung = []
  let i =0;
  let result =0;
  while (i < data.length) {
    let {viewers} = data[i] 
    result += viewers * 45
    penampung.push(result/60)
    result =0
    i++
  }
  
  
return penampung
}


function tiktokRank(data) {
  //Your code here
  if(data === undefined){
    return`Insert data`
  }
  if(data.length === 0){
    return[];
  }
  let group = {Platinum: [], Gold: [], Bronze: []};

  let rewardUser = convertData(data);
  let totalPoint =calculateTotalPoint(rewardUser);
  let viewers2 =viewTime(data);

  let result = ""
  let i = 0;
  while(i < data.length){
    let compare = data[i]
    if(totalPoint[i] > 5000 && viewers2[i] > 1000){
      group.Platinum.push(compare.user) 
    }else if(totalPoint[i] >= 2500 && totalPoint[i] <= 5000 && viewers2[i] >= 500 && viewers2[i] <= 1000){
      group.Gold.push(compare.user)
    }else{
      group.Bronze.push(compare.user)
    }
    i++
  }
  return group
}
// TEST CASE
console.log(tiktokRank([])); // [];
console.log(tiktokRank()); // Insert data


// TEST CASE
// console.log(tiktokRank([])); // [];
// console.log(tiktokRank()); // Insert data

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

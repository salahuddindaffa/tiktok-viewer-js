const {
  convertData,
  calculateTotalPoint,
  viewTime,
  tiktokRank,
} = require("../index.js");
const Restriction = require("hacktiv8-restriction");

describe("Tiktok Viewer", () => {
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
  ];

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

  it("should combine the array of rewards data (20)", () => {
    const result1 = convertData(data1);
    const result2 = convertData(data2);

    const expected1 = [
      ["Rocket", 11, "Chocolate", 13, "Ferrari", 1],
      ["Diamond", 9, "Heart", 20, "Ferrari", 7, "Star", 30],
      ["Diamond", 1, "Star", 5],
    ];
    const expected2 = [
      ["Rocket", 11, "Chocolate", 13, "Diamond", 1, "Ferrari", 1],
      ["Diamond", 9, "Heart", 20, "Ferrari", 7, "Star", 30],
      ["Diamond", 1, "Star", 5, "Ferrari", 4, "Heart", 15],
      [
        "Star",
        6,
        "Diamond",
        15,
        "Rocket",
        5,
        "Heart",
        2,
        "Ferrari",
        4,
        "Chocolate",
        4,
      ],
      ["Star", 30, "Heart", 10, "Chocolate", 2, "Ferrari", 4],
      ["Rocket", 3, "Star", 10, "Diamond", 5, "Heart", 4, "Ferrari", 2],
    ];

    expect(result1).toEqual(expect.arrayContaining(expected1));
    expect(result2).toEqual(expect.arrayContaining(expected2));
  });

  it("should return an array that contain the total point of each user (20)", () => {
    const result1 = calculateTotalPoint(convertData(data1));
    const result2 = calculateTotalPoint(convertData(data2));
    const expected1 = [4200, 6600, 275];
    const expected2 = [4350, 6600, 3025, 5800, 3650, 2500];

    expect(result1).toEqual(expect.arrayContaining(expected1));
    expect(result2).toEqual(expect.arrayContaining(expected2));
  });

  it("should return an array that contain the total viewTime in minutes of each user (10)", () => {
    const result1 = viewTime(data1);
    const result2 = viewTime(data2);
    const expected1 = [540, 1050, 24];
    const expected2 = [540, 1050, 555, 1035, 930, 645];

    expect(result1).toEqual(expect.arrayContaining(expected1));
    expect(result2).toEqual(expect.arrayContaining(expected2));
  });

  it("should produce output which is an object that group the user based on their rank (20)", () => {
    const result1 = tiktokRank(data1);
    const result2 = tiktokRank(data2);
    const expected1 = {
      Gold: ["Chikakiku"],
      Platinum: ["Lisa Stream"],
      Bronze: ["Mr Jack"],
    };
    const expected2 = {
      Gold: ["Chikakiku", "Mr Jack", "dj_cuap", "Dior777"],
      Platinum: ["Lisa Stream", "12yes"],
    };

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

    const result3 = tiktokRank(data3);
    const expected3 = {
      Bronze: [
        "Chikakiku",
        "Lisa Stream",
        "Mr Jack",
        "12yes",
        "dj_cuap",
        "Dior777",
      ],
    };

    expect(result1).toEqual(expected1);
    expect(result2).toEqual(expected2);
    expect(result3).toEqual(expected3);
  });

  it("should handle if parameter is empty array (10)", () => {
    const result = tiktokRank([]);
    expect(result).toEqual([]);
  });

  it("should handle if parameter is invalid (5)", () => {
    const result = tiktokRank();
    expect(result).toEqual("Insert data");
  });

  test("check restriction (-100)", async () => {
    const checkRestriction = new Restriction("../index.js");
    checkRestriction.rules = ["match", "split", "concat", "search"];
    const result = await checkRestriction.readCode();
    expect(result).toBe(null);
  });
});

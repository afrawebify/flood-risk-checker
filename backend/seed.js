const mongoose = require("mongoose");
const path = require("path");
const dotenv = require("dotenv");
const Zone = require("./models/Zone");

dotenv.config();
dotenv.config({ path: path.join(__dirname, ".env") });

const zones = [

  {
    name: "Kuttanad Zone",
    district: "Alappuzha",
    riskLevel: "high",
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [76.435, 9.305000000000001],
          [76.495, 9.305000000000001],
          [76.495, 9.365],
          [76.435, 9.365],
          [76.435, 9.305000000000001]
        ]
      ]
    }
  },

  {
    name: "Alappuzha Town",
    district: "Alappuzha",
    riskLevel: "medium",
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [76.30499999999999, 9.455],
          [76.365, 9.455],
          [76.365, 9.514999999999999],
          [76.30499999999999, 9.514999999999999],
          [76.30499999999999, 9.455]
        ]
      ]
    }
  },
    {
  name: "Cherthala Belt",
  district: "Alappuzha",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.295, 9.615],
        [76.355, 9.615],
        [76.355, 9.674999999999999],
        [76.295, 9.674999999999999],
        [76.295, 9.615]
      ]
    ]
  }
},

{
  name: "Ernakulam Lowlands",
  district: "Ernakulam",
  riskLevel: "high",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.27, 9.92],
        [76.33, 9.92],
        [76.33, 9.979999999999999],
        [76.27, 9.979999999999999],
        [76.27, 9.92]
      ]
    ]
  }
},

{
  name: "Fort Kochi",
  district: "Ernakulam",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.21, 9.935],
        [76.27, 9.935],
        [76.27, 9.995],
        [76.21, 9.995],
        [76.21, 9.935]
      ]
    ]
  }
},
    {
  name: "Vypin Island",
  district: "Ernakulam",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.19, 9.97],
        [76.25, 9.97],
        [76.25, 10.03],
        [76.19, 10.03],
        [76.19, 9.97]
      ]
    ]
  }
},

{
  name: "Kottayam Central",
  district: "Kottayam",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.49, 9.56],
        [76.55, 9.56],
        [76.55, 9.62],
        [76.49, 9.62],
        [76.49, 9.56]
      ]
    ]
  }
},

{
  name: "Vaikom",
  district: "Kottayam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.38, 9.72],
        [76.44, 9.72],
        [76.44, 9.78],
        [76.38, 9.78],
        [76.38, 9.72]
      ]
    ]
  }
},

{
  name: "Changanassery",
  district: "Kottayam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.52, 9.42],
        [76.58, 9.42],
        [76.58, 9.479999999999999],
        [76.52, 9.479999999999999],
        [76.52, 9.42]
      ]
    ]
  }
},
    {
  name: "Thrissur City",
  district: "Thrissur",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.19, 10.49],
        [76.25, 10.49],
        [76.25, 10.549999999999999],
        [76.19, 10.549999999999999],
        [76.19, 10.49]
      ]
    ]
  }
},

{
  name: "Chalakudy",
  district: "Thrissur",
  riskLevel: "high",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.31, 10.270000000000001],
        [76.37, 10.270000000000001],
        [76.37, 10.33],
        [76.31, 10.33],
        [76.31, 10.270000000000001]
      ]
    ]
  }
},

{
  name: "Kodakara",
  district: "Thrissur",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.15, 10.32],
        [76.21000000000001, 10.32],
        [76.21000000000001, 10.379999999999999],
        [76.15, 10.379999999999999],
        [76.15, 10.32]
      ]
    ]
  }
},

{
  name: "Kozhikode City",
  district: "Kozhikode",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.75, 11.22],
        [75.81, 11.22],
        [75.81, 11.28],
        [75.75, 11.28],
        [75.75, 11.22]
      ]
    ]
  }
},

{
  name: "Koyilandy",
  district: "Kozhikode",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.64, 11.450000000000001],
        [75.7, 11.450000000000001],
        [75.7, 11.51],
        [75.64, 11.51],
        [75.64, 11.450000000000001]
      ]
    ]
  }
},

{
  name: "Vadakara",
  district: "Kozhikode",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.62, 11.57],
        [75.68, 11.57],
        [75.68, 11.629999999999999],
        [75.62, 11.629999999999999],
        [75.62, 11.57]
      ]
    ]
  }
},

{
  name: "Kannur City",
  district: "Kannur",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.34, 11.84],
        [75.4, 11.84],
        [75.4, 11.899999999999999],
        [75.34, 11.899999999999999],
        [75.34, 11.84]
      ]
    ]
  }
},
    {
  name: "Thalassery",
  district: "Kannur",
  riskLevel: "high",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.46, 11.72],
        [75.52, 11.72],
        [75.52, 11.78],
        [75.46, 11.78],
        [75.46, 11.72]
      ]
    ]
  }
},

{
  name: "Payyannur",
  district: "Kannur",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.22, 12.120000000000001],
        [75.28, 12.120000000000001],
        [75.28, 12.18],
        [75.22, 12.18],
        [75.22, 12.120000000000001]
      ]
    ]
  }
},

{
  name: "Wayanad Lowlands",
  district: "Wayanad",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.09, 11.65],
        [76.15, 11.65],
        [76.15, 11.709999999999999],
        [76.09, 11.709999999999999],
        [76.09, 11.65]
      ]
    ]
  }
},

{
  name: "Mananthavady",
  district: "Wayanad",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.17, 11.790000000000001],
        [76.23, 11.790000000000001],
        [76.23, 11.85],
        [76.17, 11.85],
        [76.17, 11.790000000000001]
      ]
    ]
  }
},

{
  name: "Kalpetta",
  district: "Wayanad",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.05, 11.59],
        [76.11, 11.59],
        [76.11, 11.649999999999999],
        [76.05, 11.649999999999999],
        [76.05, 11.59]
      ]
    ]
  }
},

{
  name: "Pathanamthitta Town",
  district: "Pathanamthitta",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.75, 9.23],
        [76.81, 9.23],
        [76.81, 9.29],
        [76.75, 9.29],
        [76.75, 9.23]
      ]
    ]
  }
},

{
  name: "Konni",
  district: "Pathanamthitta",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.87, 9.21],
        [76.93, 9.21],
        [76.93, 9.27],
        [76.87, 9.27],
        [76.87, 9.21]
      ]
    ]
  }
},

{
  name: "Adoor",
  district: "Pathanamthitta",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.67, 9.270000000000001],
        [76.73, 9.270000000000001],
        [76.73, 9.33],
        [76.67, 9.33],
        [76.67, 9.270000000000001]
      ]
    ]
  }
},

{
  name: "Kollam City",
  district: "Kollam",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.59, 8.870000000000001],
        [76.65, 8.870000000000001],
        [76.65, 8.93],
        [76.59, 8.93],
        [76.59, 8.870000000000001]
      ]
    ]
  }
},

{
  name: "Ashtamudi Lake",
  district: "Kollam",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.47, 8.83],
        [76.53, 8.83],
        [76.53, 8.889999999999999],
        [76.47, 8.889999999999999],
        [76.47, 8.83]
      ]
    ]
  }
},

{
  name: "Kunnathur",
  district: "Kollam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.67, 8.97],
        [76.73, 8.97],
        [76.73, 9.03],
        [76.67, 9.03],
        [76.67, 8.97]
      ]
    ]
  }
},

{
  name: "Thiruvananthapuram City",
  district: "Thiruvananthapuram",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.9, 8.49],
        [76.96000000000001, 8.49],
        [76.96000000000001, 8.549999999999999],
        [76.9, 8.549999999999999],
        [76.9, 8.49]
      ]
    ]
  }
},

{
  name: "Neyyar",
  district: "Thiruvananthapuram",
  riskLevel: "high",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.92, 8.370000000000001],
        [76.98, 8.370000000000001],
        [76.98, 8.43],
        [76.92, 8.43],
        [76.92, 8.370000000000001]
      ]
    ]
  }
},
    {
  name: "Varkala",
  district: "Thiruvananthapuram",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.67999999999999, 8.71],
        [76.74, 8.71],
        [76.74, 8.77],
        [76.67999999999999, 8.77],
        [76.67999999999999, 8.71]
      ]
    ]
  }
},

{
  name: "Attingal",
  district: "Thiruvananthapuram",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.82, 8.620000000000001],
        [76.88, 8.620000000000001],
        [76.88, 8.68],
        [76.82, 8.68],
        [76.82, 8.620000000000001]
      ]
    ]
  }
},

{
  name: "Punalur",
  district: "Kollam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.87, 9.020000000000001],
        [76.93, 9.020000000000001],
        [76.93, 9.08],
        [76.87, 9.08],
        [76.87, 9.020000000000001]
      ]
    ]
  }
},

{
  name: "Paravur",
  district: "Ernakulam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.15, 10.09],
        [76.21000000000001, 10.09],
        [76.21000000000001, 10.149999999999999],
        [76.15, 10.149999999999999],
        [76.15, 10.09]
      ]
    ]
  }
},

{
  name: "Perumbavoor",
  district: "Ernakulam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.42, 10.040000000000001],
        [76.48, 10.040000000000001],
        [76.48, 10.1],
        [76.42, 10.1],
        [76.42, 10.040000000000001]
      ]
    ]
  }
},

{
  name: "Muvattupuzha",
  district: "Ernakulam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.57, 10.020000000000001],
        [76.63, 10.020000000000001],
        [76.63, 10.08],
        [76.57, 10.08],
        [76.57, 10.020000000000001]
      ]
    ]
  }
},

{
  name: "Kothamangalam",
  district: "Ernakulam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.67, 10.030000000000001],
        [76.73, 10.030000000000001],
        [76.73, 10.09],
        [76.67, 10.09],
        [76.67, 10.030000000000001]
      ]
    ]
  }
},

{
  name: "Aluva",
  district: "Ernakulam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.32, 10.09],
        [76.38, 10.09],
        [76.38, 10.149999999999999],
        [76.32, 10.149999999999999],
        [76.32, 10.09]
      ]
    ]
  }
},
    {
  name: "Angamaly",
  district: "Ernakulam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.36, 10.120000000000001],
        [76.42, 10.120000000000001],
        [76.42, 10.18],
        [76.36, 10.18],
        [76.36, 10.120000000000001]
      ]
    ]
  }
},

{
  name: "Piravom",
  district: "Ernakulam",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.52, 9.870000000000001],
        [76.58, 9.870000000000001],
        [76.58, 9.93],
        [76.52, 9.93],
        [76.52, 9.870000000000001]
      ]
    ]
  }
},

{
  name: "Thodupuzha",
  district: "Idukki",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.7, 9.870000000000001],
        [76.76, 9.870000000000001],
        [76.76, 9.93],
        [76.7, 9.93],
        [76.7, 9.870000000000001]
      ]
    ]
  }
},

{
  name: "Adimali",
  district: "Idukki",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [77.12, 9.67],
        [77.18, 9.67],
        [77.18, 9.729999999999999],
        [77.12, 9.729999999999999],
        [77.12, 9.67]
      ]
    ]
  }
},

{
  name: "Devikulam",
  district: "Idukki",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [77.02, 9.770000000000001],
        [77.08, 9.770000000000001],
        [77.08, 9.83],
        [77.02, 9.83],
        [77.02, 9.770000000000001]
      ]
    ]
  }
},

{
  name: "Udumbanchola",
  district: "Idukki",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [77.07, 9.57],
        [77.13, 9.57],
        [77.13, 9.629999999999999],
        [77.07, 9.629999999999999],
        [77.07, 9.57]
      ]
    ]
  }
},

{
  name: "Palakkad Lowlands",
  district: "Palakkad",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.62, 10.75],
        [76.68, 10.75],
        [76.68, 10.809999999999999],
        [76.62, 10.809999999999999],
        [76.62, 10.75]
      ]
    ]
  }
},

{
  name: "Pattambi",
  district: "Palakkad",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.02, 10.770000000000001],
        [76.08, 10.770000000000001],
        [76.08, 10.83],
        [76.02, 10.83],
        [76.02, 10.770000000000001]
      ]
    ]
  }
},

{
  name: "Ottapalam",
  district: "Palakkad",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.39, 10.73],
        [76.45, 10.73],
        [76.45, 10.79],
        [76.39, 10.79],
        [76.39, 10.73]
      ]
    ]
  }
},

{
  name: "Malappuram",
  district: "Malappuram",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.03999999999999, 11.0],
        [76.1, 11.0],
        [76.1, 11.059999999999999],
        [76.03999999999999, 11.059999999999999],
        [76.03999999999999, 11.0]
      ]
    ]
  }
},

{
  name: "Tirur",
  district: "Malappuram",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.88, 10.870000000000001],
        [75.94, 10.870000000000001],
        [75.94, 10.93],
        [75.88, 10.93],
        [75.88, 10.870000000000001]
      ]
    ]
  }
},

{
  name: "Nilambur",
  district: "Malappuram",
  riskLevel: "low",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [76.27, 11.270000000000001],
        [76.33, 11.270000000000001],
        [76.33, 11.33],
        [76.27, 11.33],
        [76.27, 11.270000000000001]
      ]
    ]
  }
},

{
  name: "Ponnani Coast",
  district: "Malappuram",
  riskLevel: "medium",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [75.92, 10.72],
        [75.98, 10.72],
        [75.98, 10.78],
        [75.92, 10.78],
        [75.92, 10.72]
      ]
    ]
  }
}

];

async function seed(){

try{

await mongoose.connect(process.env.MONGO_URI);

await Zone.deleteMany();

await Zone.insertMany(zones);

console.log("Database Seeded Successfully");

process.exit();

}

catch(err){

console.log(err);

process.exit(1);

}

}

seed();

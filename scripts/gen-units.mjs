import fs from "fs";
const out = [];
const FLOORS = 22;
const statuses = ["Sold", "Sold", "Booked", "Available"];
for (let f = 1; f <= FLOORS; f++) {
  const row = [
    { suffix: "01", type: "3 BHK", planId: "3bhk-a", carpet: "1,680 sq.ft", facing: "East",  price: 11500000 },
    { suffix: "02", type: "2 BHK", planId: "2bhk-a", carpet: "1,150 sq.ft", facing: "West",  price: 7800000 },
    { suffix: "03", type: "2 BHK", planId: "2bhk-b", carpet: "1,050 sq.ft", facing: "North", price: 6500000 },
  ];
  row.forEach((u, i) => {
    out.push({
      id: `imperial-heights-${f}${u.suffix}`,
      projectId: "imperial-heights",
      tower: "A",
      floor: f,
      flatNo: `${f}${u.suffix}`,
      type: u.type,
      planId: u.planId,
      carpetArea: u.carpet,
      facing: u.facing,
      price: u.price + f * 25000,
      status: f > 17 ? "Available" : statuses[(f + i) % statuses.length],
    });
  });
}
fs.writeFileSync("data/units.json", JSON.stringify(out, null, 2));
console.log("units:", out.length);

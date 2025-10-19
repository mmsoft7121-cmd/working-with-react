import React from "react";
const menu = [
  { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
  { category: "Vegetables", items: ["Carrot", "Spinach"] },
];

export default function MenuCategories() {
  return (
    <div>
      {menu.map((group) => (
        <div key={group.category} className="mb-3">
          <h4 className="font-medium">{group.category}</h4>
          <ul className="list-disc pl-5">
            {group.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

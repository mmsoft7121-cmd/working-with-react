import React from "react";
const shoppingList = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];

export default function ShoppingList() {
  return (
    <ul className="list-disc pl-5">
      {shoppingList.map((item) => (
        <li
          key={item}
          className={item === "Eggs" ? "line-through text-gray-500" : ""}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

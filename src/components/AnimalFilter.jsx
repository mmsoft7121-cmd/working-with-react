import React from "react";
const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];

export default function AnimalFilter() {
  const filtered = animals.filter((a) => a.startsWith("E"));
  return (
    <ul className="list-disc pl-5">
      {filtered.map((a) => (
        <li key={a}>{a}</li>
      ))}
    </ul>
  );
}

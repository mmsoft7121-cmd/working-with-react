import React from "react";
const students = [
  { id: 1, name: "Alice", grade: "A" },
  { id: 2, name: "Bob", grade: "B" },
  { id: 3, name: "Charlie", grade: "A" },
  { id: 4, name: "David", grade: "C" },
];

export default function StudentGroups() {
  const grouped = students.reduce((acc, s) => {
    (acc[s.grade] ||= []).push(s.name);
    return acc;
  }, {});

  return (
    <div>
      {Object.entries(grouped).map(([grade, names]) => (
        <div key={grade} className="mb-2">
          <h4 className="font-medium">Grade {grade}</h4>
          <ul className="list-disc pl-5">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

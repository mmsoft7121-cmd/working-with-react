import React from "react";
const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

export default function BookList() {
  return (
    <ol className="list-decimal pl-5">
      {books.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ol>
  );
}

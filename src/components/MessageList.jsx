import React from "react";
const messages = [];

export default function MessageList() {
  return messages.length === 0 ? (
    <p className="text-gray-500">No new messages</p>
  ) : (
    <ul className="list-disc pl-5">
      {messages.map((m, i) => (
        <li key={i}>{m}</li>
      ))}
    </ul>
  );
}

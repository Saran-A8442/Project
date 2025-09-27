import React from "react";

export default function ClassroomResult() {
  const students = [85, 32, 74, 28, 56]; // only marks
  const passMark = 40;
  const totalStudents = students.length;

  const passed = students.filter(marks => marks >= passMark).length;
  const failed = totalStudents - passed;

  const passPercentage = ((passed / totalStudents) * 100).toFixed(2);
  const failPercentage = ((failed / totalStudents) * 100).toFixed(2);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>Classroom Results</h2>
      <p>Total Students: {totalStudents}</p>
      <p>Passed Students: {passed}</p>
      <p>Failed Students: {failed}</p>
      <p>Pass Percentage: {passPercentage}%</p>
      <p>Fail Percentage: {failPercentage}%</p>
    </div>
  );
}
// Removed duplicate export default statement
import React from 'react';
import { majors } from '../reducers/studentReducer';

const MajorFilter = ({ selectedMajor, onFilterChange }) => {
  return (
    <div>
      <label>Filter by Major: </label>
      <select value={selectedMajor} onChange={(e) => onFilterChange(e.target.value)}>
        <option value="All">All Majors</option>
        {majors.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  );
};

export default MajorFilter;
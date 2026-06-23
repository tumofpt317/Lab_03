import React from 'react';
import { majors } from '../reducers/studentReducer';

const StudentForm = ({
  name,
  age,
  major,
  isEditing,
  onNameChange,
  onAgeChange,
  onMajorChange,
  onSubmit,
  onCancel,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <h3>{isEditing ? 'Edit Student' : 'Add Student'}</h3>

      <div>
        <label>Name: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Enter student name"
          required
        />
      </div>

      <div>
        <label>Age: </label>
        <input
          type="number"
          min="1"
          value={age}
          onChange={(e) => onAgeChange(e.target.value)}
          placeholder="Enter student age"
          required
        />
      </div>

      <div>
        <label>Major: </label>
        <select value={major} onChange={(e) => onMajorChange(e.target.value)} required>
          <option value="">-- Select Major --</option>
          {majors.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <button type="submit">{isEditing ? 'Update Student' : 'Add Student'}</button>
      {isEditing && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default StudentForm;
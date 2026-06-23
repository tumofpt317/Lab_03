import React, {
  useState,
  useEffect,
  useReducer,
  useContext,
  useMemo,
  useCallback,
} from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { studentReducer, initialStudents } from '../reducers/studentReducer';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
import SearchBar from './SearchBar';
import MajorFilter from './MarjorFilter';
import StudentCount from './StudentCount';
import ThemeToggle from './ThemeToggle';

const STORAGE_KEY = 'student_management_data';

// Load saved data from localStorage when the reducer initializes
const loadInitialState = (initial) => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initial;
  } catch (error) {
    return initial;
  }
};

const StudentManagement = () => {
  const { theme } = useContext(ThemeContext);

  const [students, dispatch] = useReducer(
    studentReducer,
    initialStudents,
    loadInitialState
  );

  // Form state
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [major, setMajor] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Search & filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('All');

  // Persist students to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // Generate a unique ID for new students
  const generateId = useCallback(() => {
    return students.length > 0
      ? Math.max(...students.map((s) => s.id)) + 1
      : 1;
  }, [students]);

  const resetForm = useCallback(() => {
    setName('');
    setAge('');
    setMajor('');
    setEditingId(null);
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!name.trim() || !age || !major) return;

      if (editingId) {
        dispatch({
          type: 'UPDATE_STUDENT',
          payload: { id: editingId, name, age: Number(age), major },
        });
      } else {
        dispatch({
          type: 'ADD_STUDENT',
          payload: { id: generateId(), name, age: Number(age), major },
        });
      }
      resetForm();
    },
    [name, age, major, editingId, generateId, resetForm]
  );

  const handleEdit = useCallback((student) => {
    setName(student.name);
    setAge(student.age);
    setMajor(student.major);
    setEditingId(student.id);
  }, []);

  const handleDelete = useCallback(
    (id) => {
      dispatch({ type: 'DELETE_STUDENT', payload: id });
      if (editingId === id) resetForm();
    },
    [editingId, resetForm]
  );

  const handleSearchChange = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  const handleFilterChange = useCallback((value) => {
    setSelectedMajor(value);
  }, []);

  // Optimized filtering: search by name + filter by major
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesName = student.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesMajor =
        selectedMajor === 'All' || student.major === selectedMajor;
      return matchesName && matchesMajor;
    });
  }, [students, searchTerm, selectedMajor]);

  const containerStyle = {
    background: theme === 'dark' ? '#222' : '#fff',
    color: theme === 'dark' ? '#fff' : '#000',
    padding: '20px',
  };

  return (
    <div className="app-container" style={containerStyle}>
      <h2>Student Management</h2>
      <ThemeToggle />

      <StudentForm
        name={name}
        age={age}
        major={major}
        isEditing={editingId !== null}
        onNameChange={setName}
        onAgeChange={setAge}
        onMajorChange={setMajor}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      <hr />

      <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      <MajorFilter
        selectedMajor={selectedMajor}
        onFilterChange={handleFilterChange}
      />
      <StudentCount count={filteredStudents.length} />

      <StudentList
        students={filteredStudents}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default StudentManagement;
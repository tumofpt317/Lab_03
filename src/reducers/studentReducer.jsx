export const initialStudents = [
  { id: 1, name: 'Nguyen Van A', age: 20, major: 'Information Technology' },
  { id: 2, name: 'Tran Thi B', age: 21, major: 'Business Administration' },
  { id: 3, name: 'Le Van C', age: 22, major: 'Marketing' },
  { id: 4, name: 'Pham Thi D', age: 20, major: 'Software Engineering' },
];

export const majors = [
  'Information Technology',
  'Business Administration',
  'Marketing',
  'Software Engineering',
];

export const studentReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_STUDENT':
      return [...state, action.payload];

    case 'DELETE_STUDENT':
      return state.filter((student) => student.id !== action.payload);

    case 'UPDATE_STUDENT':
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student
      );

    default:
      return state;
  }
};
import { ThemeProvider } from './context/ThemeContext';
import StudentManagement from './components/StudentManagement';

const App = () => {
  return (
    <ThemeProvider>
      <StudentManagement />
    </ThemeProvider>
  );
};

export default App;
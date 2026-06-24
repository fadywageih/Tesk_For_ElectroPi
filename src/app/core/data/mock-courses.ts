import { CourseStatus } from '../enums';
import { Course } from '../models'; 

export const MOCK_COURSES: Course[] = [
  {
    id: 1,
    name: 'Advanced Angular Development',
    description: 'Master Angular with standalone components, signals, and modern best practices.',
    instructor: 'Ahmed Hassan',
    duration: 40,
    status: CourseStatus.ACTIVE,
    startDate: '2024-01-15',
    endDate: '2024-03-15',
    enrolledStudents: 25,
    maxStudents: 30,
    category: 'Web Development',
    level: 'Advanced'
  },
  {
    id: 2,
    name: 'React.js Complete Guide',
    description: 'Learn React from basics to advanced with hooks, context, and Redux.',
    instructor: 'Sara Ahmed',
    duration: 35,
    status: CourseStatus.UPCOMING,
    startDate: '2024-02-01',
    endDate: '2024-04-01',
    enrolledStudents: 15,
    maxStudents: 25,
    category: 'Web Development',
    level: 'Intermediate'
  },
  {
    id: 3,
    name: 'Node.js Backend Development',
    description: 'Build scalable backend applications with Node.js, Express, and MongoDB.',
    instructor: 'Mohamed Ali',
    duration: 45,
    status: CourseStatus.ACTIVE,
    startDate: '2024-01-01',
    endDate: '2024-03-30',
    enrolledStudents: 30,
    maxStudents: 30,
    category: 'Backend Development',
    level: 'Advanced'
  },
  {
    id: 4,
    name: 'Python for Data Science',
    description: 'Comprehensive guide to Python for data analysis and machine learning.',
    instructor: 'Fatima Zahra',
    duration: 50,
    status: CourseStatus.COMPLETED,
    startDate: '2023-10-01',
    endDate: '2023-12-15',
    enrolledStudents: 20,
    maxStudents: 25,
    category: 'Data Science',
    level: 'Intermediate'
  },
  {
    id: 5,
    name: 'DevOps Engineering',
    description: 'Learn CI/CD, Docker, Kubernetes, and cloud deployment strategies.',
    instructor: 'Omar Sayed',
    duration: 30,
    status: CourseStatus.CANCELLED,
    startDate: '2024-03-01',
    endDate: '2024-05-01',
    enrolledStudents: 10,
    maxStudents: 20,
    category: 'DevOps',
    level: 'Advanced'
  },
  {
    id: 6,
    name: 'Full Stack Web Development',
    description: 'Complete web development with HTML, CSS, JavaScript, and modern frameworks.',
    instructor: 'Nour Ibrahim',
    duration: 60,
    status: CourseStatus.ACTIVE,
    startDate: '2024-01-20',
    endDate: '2024-05-20',
    enrolledStudents: 28,
    maxStudents: 35,
    category: 'Web Development',
    level: 'Beginner'
  }
];
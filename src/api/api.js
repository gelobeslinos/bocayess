export const fetchStudents = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Failed to fetch');
    return await response.json();
  } catch (error) {
    throw error;
  }
};

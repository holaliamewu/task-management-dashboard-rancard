export async function getTodos() {
 const response = await fetch('https://dummyjson.com/todos');
 if (!response.ok) {
  throw new Error('Failed to fetch todos');
 }
 return response.json();
}

export async function login({ username, password }) {
 const response = await fetch('https://dummyjson.com/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password }),
 });
 if (!response.ok) {
  throw new Error('Login failed');
 }
 return response.json();
}
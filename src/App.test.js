import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders login page for unauthenticated user', () => {
  // Mocking Cookies.get to simulate unauthenticated user
  document.cookie = 'jwt_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  render(<App />, { wrapper: BrowserRouter });
  // Assuming your login form has a button with text "Login"
  const loginButton = screen.getByRole('button', { name: /login/i });
  expect(loginButton).toBeInTheDocument();
});

import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders the application shell', () => {
  render(<App />);
  expect(screen.getByRole('main')).toBeInTheDocument();
});

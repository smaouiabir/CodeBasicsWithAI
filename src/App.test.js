// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CodeBasicsWithAI title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CodeBasicsWithAI/i);
    expect(titleElement).toBeInTheDocument();
});

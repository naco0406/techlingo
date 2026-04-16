import { render, screen } from '@testing-library/react';

import { App } from './App';

describe('App', () => {
  it('renders the home page after loading', async () => {
    render(<App />);
    expect(await screen.findByText('카테고리', {}, { timeout: 2000 })).toBeInTheDocument();
  });

  it('renders the bottom navigation', () => {
    render(<App />);
    expect(screen.getByText('홈')).toBeInTheDocument();
    expect(screen.getByText('학습')).toBeInTheDocument();
    expect(screen.getByText('리더보드')).toBeInTheDocument();
    expect(screen.getByText('프로필')).toBeInTheDocument();
  });
});

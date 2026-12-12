
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Landing from './Landing';

describe('Landing page', () => {
  it('shows the product headline and workspace action', () => {
    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: /see something/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /start understanding/i })
    ).toBeInTheDocument();
  });
});

import '@testing-library/jest-dom/vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { storage } from './utils/storage';

describe('Aidquiz App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows splash logo & name, then navigates to onboarding and home page', () => {
    vi.useFakeTimers();
    render(<App />);

    expect(screen.getByText('Aidquiz')).toBeInTheDocument();
    expect(screen.getByLabelText('Loading Aidquiz')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('Quick First Aid Guidance')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next/i }));
    expect(screen.getByText('Interactive Safety Quizzes')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next/i }));
    fireEvent.click(screen.getByRole('button', { name: /Get Started/i }));

    expect(screen.getByText(/Emergency on Campus\?/i)).toBeInTheDocument();
  });

  it('renders the Emergency Hub home screen for onboarded users', () => {
    storage.setOnboarded(true);
    vi.useFakeTimers();
    render(<App />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(screen.getByText('Aidquiz')).toBeInTheDocument();
    expect(screen.getByText(/Emergency on Campus\?/i)).toBeInTheDocument();
    expect(screen.getByText('Hands-Only CPR & AED')).toBeInTheDocument();
    expect(screen.getByText(/Start Interactive Quiz/i)).toBeInTheDocument();
  });

  it('filters first aid guides by search query and opens guide steps', () => {
    storage.setOnboarded(true);
    vi.useFakeTimers();
    render(<App />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    fireEvent.click(screen.getByRole('button', { name: /^Guides$/i }));
    const searchInput = screen.getByLabelText('Search first aid guides');
    fireEvent.change(searchInput, { target: { value: 'burn' } });

    expect(screen.getByText('Chemical & Thermal Lab Burns')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Chemical & Thermal Lab Burns'));
    expect(screen.getByText('Step-by-Step Response')).toBeInTheDocument();
  });

  it('completes a quiz question with instant explanation and toggles dark mode', () => {
    storage.setOnboarded(true);
    vi.useFakeTimers();
    render(<App />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    fireEvent.click(screen.getByRole('button', { name: /Switch to dark mode/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: /^Quiz$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Start 6-Question Quiz/i }));
    expect(screen.getByText(/Question 1 of 6/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /100–120 compressions per minute/i }));
    expect(screen.getByText(/Explanation:/i)).toBeInTheDocument();
  });

  it('allows adding a custom kit item on Kit & SOS tab', () => {
    storage.setOnboarded(true);
    vi.useFakeTimers();
    render(<App />);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    fireEvent.click(screen.getByRole('button', { name: /Kit & SOS/i }));
    const input = screen.getByLabelText('New first aid kit item');
    fireEvent.change(input, { target: { value: 'Asthma Inhaler' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add kit item' }));
    expect(screen.getByText('Asthma Inhaler')).toBeInTheDocument();
  });
});

import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

describe('Portfolio Core Components', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Navbar with all navigation links and toggles theme', () => {
    const toggleTheme = vi.fn();
    render(<Navbar theme="dark" toggleTheme={toggleTheme} />);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Skills')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('Journey')).toBeInTheDocument();
    expect(screen.getByText('Certifications')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();

    const themeBtn = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(themeBtn);
    expect(toggleTheme).toHaveBeenCalledTimes(1);
  });

  it('renders Hero greeting, role, and CTAs', () => {
    render(<Hero />);
    expect(screen.getByText("Hello, I'm Sathish Kumar.")).toBeInTheDocument();
    expect(screen.getByText(/Full Stack Developer \| CSE Student/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('link', { name: /contact me/i })).toHaveAttribute('href', '#contact');
  });

  it('filters Projects by category and search input', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, data: {} }),
    });

    render(<Projects />);

    expect(screen.getByText('Smart Traffic Finder')).toBeInTheDocument();
    expect(screen.getByText('Buddy AI')).toBeInTheDocument();
    expect(screen.getByText('InfraSight AI')).toBeInTheDocument();
    expect(screen.getByText('Hostel Booking System')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Full Stack' }));
    expect(screen.getByText('Hostel Booking System')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Buddy AI')).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('tab', { name: 'All' }));
    const searchInput = screen.getByLabelText(/filter projects/i);
    fireEvent.change(searchInput, { target: { value: 'OpenStreetMap' } });
    expect(screen.getByText('Smart Traffic Finder')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Hostel Booking System')).not.toBeInTheDocument();
    });
  });

  it('validates Contact form before submitting and handles backend success', async () => {
    render(<Contact />);

    // Invalid empty submit
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/enter your name/i);

    // Valid submit mocked
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        message: 'Message sent successfully!',
      }),
    });

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'recruiter@example.dev' } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Full Stack Role' } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Let us connect about an engineering role.' } });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/message sent successfully/i);
    });
  });
});

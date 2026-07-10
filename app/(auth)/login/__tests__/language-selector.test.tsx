import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LanguageSelector from '../language-selector';

// LanguageSelector calls useRouter().refresh() after switching — mock the
// app-router so the component renders outside a Next request context.
const refreshMock = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: refreshMock }) }));

describe('LanguageSelector', () => {
  it('renders with Vietnamese as default locale', () => {
    render(<LanguageSelector />);
    expect(screen.getByText('VN')).toBeInTheDocument();
  });

  it('renders with provided locale', () => {
    render(<LanguageSelector locale="en" />);
    expect(screen.getByText('EN')).toBeInTheDocument();
  });

  it('renders flag image for active locale', () => {
    render(<LanguageSelector locale="vi" />);
    const imgs = screen.getAllByAltText('');
    expect(imgs.length).toBeGreaterThan(0); // At least the flag image
  });

  it('renders chevron icon', () => {
    render(<LanguageSelector locale="vi" />);
    const images = screen.getAllByAltText('');
    expect(images.length).toBeGreaterThan(1); // flag + chevron
  });

  it('opens dropdown when button is clicked', () => {
    render(<LanguageSelector locale="vi" />);
    const button = screen.getByRole('button');
    fireEvent.click(button);

    const listbox = screen.getByRole('listbox');
    expect(listbox).toBeInTheDocument();
  });

  it('closes dropdown when clicking outside', async () => {
    const { container } = render(<LanguageSelector locale="vi" />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.mouseDown(container);

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  it('closes dropdown on Escape key', async () => {
    render(<LanguageSelector locale="vi" />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  it('shows the active language in the toggle and lists the others in the dropdown', async () => {
    const user = userEvent.setup();
    render(<LanguageSelector locale="vi" />);

    const toggle = screen.getByRole('button');
    expect(toggle).toHaveTextContent('VN');

    await user.click(toggle);

    // Active (VN) stays in the toggle; the dropdown lists only the other(s).
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(1);
    expect(options[0]).toHaveTextContent('EN');
  });

  it('does not call setLocaleAction when toggling the current-locale button', async () => {
    const mockSetLocale = vi.fn();
    render(<LanguageSelector locale="vi" setLocaleAction={mockSetLocale} />);

    const toggle = screen.getByRole('button');
    fireEvent.click(toggle); // open
    fireEvent.click(toggle); // close — never picks a new locale

    await waitFor(() => {
      expect(mockSetLocale).not.toHaveBeenCalled();
    });
  });

  it('calls setLocaleAction with the chosen locale', async () => {
    const mockSetLocale = vi.fn();
    render(<LanguageSelector locale="vi" setLocaleAction={mockSetLocale} />);

    fireEvent.click(screen.getByRole('button')); // open (only the toggle exists yet)
    fireEvent.click(screen.getByRole('button', { name: /EN/ })); // the EN option

    await waitFor(() => {
      expect(mockSetLocale).toHaveBeenCalledWith('en');
    });
  });

  it('has correct aria attributes for dropdown', () => {
    render(<LanguageSelector locale="vi" />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-haspopup', 'listbox');
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('updates aria-expanded when dropdown opens', async () => {
    render(<LanguageSelector locale="vi" />);
    const button = screen.getByRole('button');

    fireEvent.click(button);

    await waitFor(() => {
      expect(button).toHaveAttribute('aria-expanded', 'true');
    });
  });

  it('lists only the non-active language in the dropdown', () => {
    render(<LanguageSelector locale="vi" />);
    fireEvent.click(screen.getByRole('button'));

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(1);
    expect(options[0]).toHaveTextContent('EN');
  });

  it('shows the current locale in the toggle, offering the other in the dropdown', () => {
    render(<LanguageSelector locale="en" />);
    const toggle = screen.getByRole('button');
    expect(toggle).toHaveTextContent('EN');

    fireEvent.click(toggle);
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(1);
    expect(options[0]).toHaveTextContent('VN');
    expect(options[0]).toHaveAttribute('aria-selected', 'false');
  });

  it('toggles dropdown open state on button click', async () => {
    const user = userEvent.setup();
    render(<LanguageSelector locale="vi" />);

    const button = screen.getByRole('button');

    // Initially closed
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    // Click to open
    await user.click(button);
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    // Click to close
    await user.click(button);
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  it('has correct button styling classes', () => {
    render(<LanguageSelector locale="vi" />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('text-white');
    expect(button).toHaveClass('rounded');
  });
});

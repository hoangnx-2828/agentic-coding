import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import GoogleLoginButton from '../google-login-button';
import type { GoogleLoginActionState } from '../google-login-button';

describe('GoogleLoginButton', () => {
  it('renders button with Google login text', () => {
    render(<GoogleLoginButton />);
    expect(screen.getByRole('button', { name: /LOGIN With Google/i })).toBeInTheDocument();
  });

  it('renders Google icon when not pending', () => {
    render(<GoogleLoginButton />);
    const img = screen.getByAltText('');
    expect(img).toBeInTheDocument();
  });

  it('submits form when button is clicked', async () => {
    const mockAction = vi.fn(async () => null);
    render(<GoogleLoginButton action={mockAction} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockAction).toHaveBeenCalled();
    });
  });

  it('shows error message when error prop is provided', () => {
    const errorMsg = 'Đăng nhập không thành công. Vui lòng thử lại.';
    render(<GoogleLoginButton error={errorMsg} />);
    expect(screen.getByText(errorMsg)).toBeInTheDocument();
  });

  it('shows error message from action state', async () => {
    const errorMsg = 'Auth provider not configured';
    const mockAction = vi.fn(async () => ({ error: errorMsg }));
    render(<GoogleLoginButton action={mockAction} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(errorMsg)).toBeInTheDocument();
    });
  });

  it('prioritizes error prop over state error', () => {
    const propError = 'Prop error';
    const stateError = 'State error';
    const mockAction = vi.fn(async () => ({ error: stateError }));
    render(<GoogleLoginButton error={propError} action={mockAction} />);

    expect(screen.getByText(propError)).toBeInTheDocument();
    expect(screen.queryByText(stateError)).not.toBeInTheDocument();
  });

  it('has aria-alert role on error message', () => {
    const errorMsg = 'Test error';
    render(<GoogleLoginButton error={errorMsg} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('renders form element', () => {
    render(<GoogleLoginButton />);
    const form = screen.getByRole('button').closest('form');
    expect(form).toBeInTheDocument();
  });

  it('uses custom pending label when provided', async () => {
    const customLabel = 'Custom Loading...';
    const mockAction = vi.fn(
      () => new Promise<GoogleLoginActionState>(() => {}) // never resolves, stays pending
    );
    render(<GoogleLoginButton action={mockAction} pendingLabel={customLabel} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(customLabel)).toBeInTheDocument();
    });
  });

  it('has correct button styling classes', () => {
    render(<GoogleLoginButton />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-[#FFEA9E]');
    expect(button).toHaveClass('text-[#00101A]');
  });

  it('shows spinner instead of icon during pending state', async () => {
    const mockAction = vi.fn(
      () => new Promise<GoogleLoginActionState>(() => {}) // never resolves, stays pending
    );
    const { container } = render(<GoogleLoginButton action={mockAction} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    // The pending spinner should be visible (has animate-spin class)
    await waitFor(() => {
      const spinner = container.querySelector('.animate-spin');
      expect(spinner).toBeInTheDocument();
    });
  });

  it('disables button while action is pending', async () => {
    const mockAction = vi.fn(
      () => new Promise<GoogleLoginActionState>(() => {}) // never resolves, stays pending
    );
    render(<GoogleLoginButton action={mockAction} />);

    const button = screen.getByRole('button');
    expect(button).not.toBeDisabled();

    fireEvent.click(button);

    await waitFor(() => {
      expect(button).toBeDisabled();
    });
  });

  it('displays pending label in button text during submission', async () => {
    const customPendingLabel = 'Processing...';
    const mockAction = vi.fn(
      () => new Promise<GoogleLoginActionState>(() => {}) // never resolves
    );
    render(
      <GoogleLoginButton
        action={mockAction}
        pendingLabel={customPendingLabel}
      />
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(customPendingLabel)).toBeInTheDocument();
    });
  });

  it('replaces icon with spinner during pending state', async () => {
    const mockAction = vi.fn(
      () => new Promise<GoogleLoginActionState>(() => {}) // never resolves
    );
    const { container } = render(<GoogleLoginButton action={mockAction} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    await waitFor(() => {
      // Spinner should be visible
      const spinner = container.querySelector('.animate-spin');
      expect(spinner).toBeInTheDocument();
      // Icon should not be visible during pending
      const img = screen.queryByAltText('');
      expect(img).not.toBeInTheDocument();
    });
  });
});

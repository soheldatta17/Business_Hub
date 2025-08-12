import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import BusinessForm from '../components/BusinessForm';
import { BusinessFormData } from '../types/Business';

// Mock the onSubmit function
const mockOnSubmit = vi.fn();

describe('BusinessForm', () => {
  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('renders all form fields', () => {
    render(<BusinessForm onSubmit={mockOnSubmit} />);

    // Check for required form fields
    expect(screen.getByLabelText(/business name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/owner name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/business address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/city/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/state/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/pincode/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/business type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/business category/i)).toBeInTheDocument();
  });

  it('shows validation errors for empty required fields', async () => {
    render(<BusinessForm onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByText('Register Business');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Business name is required')).toBeInTheDocument();
      expect(screen.getByText('Owner name is required')).toBeInTheDocument();
      expect(screen.getByText('Email is required')).toBeInTheDocument();
      expect(screen.getByText('Phone number is required')).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('validates email format', async () => {
    render(<BusinessForm onSubmit={mockOnSubmit} />);

    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });

    const submitButton = screen.getByText('Register Business');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid email format')).toBeInTheDocument();
    });
  });

  it('validates phone number format', async () => {
    render(<BusinessForm onSubmit={mockOnSubmit} />);

    const phoneInput = screen.getByLabelText(/phone number/i);
    fireEvent.change(phoneInput, { target: { value: '123' } });

    const submitButton = screen.getByText('Register Business');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid phone number')).toBeInTheDocument();
    });
  });

  it('validates pincode format', async () => {
    render(<BusinessForm onSubmit={mockOnSubmit} />);

    const pincodeInput = screen.getByLabelText(/pincode/i);
    fireEvent.change(pincodeInput, { target: { value: '123' } });

    const submitButton = screen.getByText('Register Business');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid pincode')).toBeInTheDocument();
    });
  });

  it('submits form with valid data', async () => {
    const mockSubmit = vi.fn().mockResolvedValue(undefined);
    render(<BusinessForm onSubmit={mockSubmit} />);

    // Fill out all required fields
    fireEvent.change(screen.getByLabelText(/business name/i), {
      target: { value: 'Test Business' }
    });
    fireEvent.change(screen.getByLabelText(/owner name/i), {
      target: { value: 'John Doe' }
    });
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'john@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: '1234567890' }
    });
    fireEvent.change(screen.getByLabelText(/business address/i), {
      target: { value: '123 Main St' }
    });
    fireEvent.change(screen.getByLabelText(/city/i), {
      target: { value: 'Test City' }
    });
    fireEvent.change(screen.getByLabelText(/state/i), {
      target: { value: 'Test State' }
    });
    fireEvent.change(screen.getByLabelText(/pincode/i), {
      target: { value: '123456' }
    });
    fireEvent.change(screen.getByLabelText(/business category/i), {
      target: { value: 'IT Services' }
    });

    const submitButton = screen.getByText('Register Business');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        name: 'Test Business',
        ownerName: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        address: '123 Main St',
        city: 'Test City',
        state: 'Test State',
        pincode: '123456',
        businessType: 'service',
        category: 'IT Services',
        udyamNumber: '',
        gstNumber: '',
        status: 'pending'
      });
    });
  });
});
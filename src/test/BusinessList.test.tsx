import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BusinessList from '../components/BusinessList';
import { Business } from '../types/Business';

const mockBusinesses: Business[] = [
  {
    id: '1',
    name: 'Test Business 1',
    ownerName: 'John Doe',
    email: 'john@example.com',
    phone: '1234567890',
    address: '123 Main St',
    city: 'Test City',
    state: 'Test State',
    pincode: '123456',
    businessType: 'service',
    category: 'IT Services',
    status: 'verified',
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Test Business 2',
    ownerName: 'Jane Smith',
    email: 'jane@example.com',
    phone: '0987654321',
    address: '456 Oak Ave',
    city: 'Another City',
    state: 'Another State',
    pincode: '654321',
    businessType: 'manufacturing',
    category: 'Food Processing',
    status: 'pending',
    createdAt: '2023-01-02T00:00:00Z',
    updatedAt: '2023-01-02T00:00:00Z',
    udyamNumber: 'UDYAM-XX-00-1234567'
  }
];

const mockOnRefresh = vi.fn();

describe('BusinessList', () => {
  beforeEach(() => {
    mockOnRefresh.mockClear();
  });

  it('renders business list with correct data', () => {
    render(<BusinessList businesses={mockBusinesses} onRefresh={mockOnRefresh} />);

    expect(screen.getByText('Test Business 1')).toBeInTheDocument();
    expect(screen.getByText('Test Business 2')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  it('displays correct status badges', () => {
    render(<BusinessList businesses={mockBusinesses} onRefresh={mockOnRefresh} />);

    expect(screen.getByText('verified')).toBeInTheDocument();
    expect(screen.getByText('pending')).toBeInTheDocument();
  });

  it('shows verify button for businesses with Udyam number', () => {
    render(<BusinessList businesses={mockBusinesses} onRefresh={mockOnRefresh} />);

    const verifyButtons = screen.getAllByText('Verify');
    expect(verifyButtons).toHaveLength(1); // Only business with Udyam number should have verify button
  });

  it('calls refresh when refresh button is clicked', () => {
    render(<BusinessList businesses={mockBusinesses} onRefresh={mockOnRefresh} />);

    const refreshButton = screen.getByText('Refresh');
    fireEvent.click(refreshButton);

    expect(mockOnRefresh).toHaveBeenCalledTimes(1);
  });

  it('shows empty state when no businesses', () => {
    render(<BusinessList businesses={[]} onRefresh={mockOnRefresh} />);

    expect(screen.getByText('No businesses found')).toBeInTheDocument();
    expect(screen.getByText('Get started by registering your first business')).toBeInTheDocument();
  });

  it('displays business count correctly', () => {
    render(<BusinessList businesses={mockBusinesses} onRefresh={mockOnRefresh} />);

    expect(screen.getByText('Registered Businesses (2)')).toBeInTheDocument();
  });
});
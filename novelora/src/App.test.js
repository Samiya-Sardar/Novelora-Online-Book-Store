import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import SearchBar from './Components/SearchBar';
import UserSideBar from './Components/UserSideBar';
import SideBar from './Components/SideBar';
import Footer from './Components/Footer';
import UserHomePage from './Pages/UserHomePage';
import OrderDetails from './Pages/OrderDetails';

const mockNavigate = jest.fn();

jest.mock(
  'react-router-dom',
  () => ({
    MemoryRouter: ({ children }) => <div>{children}</div>,
    Link: ({ to, children, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: '/user', search: '' }),
    useParams: () => ({ orderId: '12' }),
  }),
  { virtual: true }
);

jest.mock('axios', () => ({
  get: jest.fn(() => Promise.resolve({ data: [] })),
  post: jest.fn(() => Promise.resolve({ data: {} })),
}));

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  localStorage.setItem(
    'user',
    JSON.stringify({
      userId: 1,
      username: 'reader1',
      name: 'Reader One',
      email: 'reader@novelora.com',
      role: 'User',
    })
  );
  axios.get.mockResolvedValue({ data: [] });
});

describe('Novelora Theme, Navbar, Sidebar & Footer UI Tests', () => {
  test('Theme toggle switches between dark and light mode and updates data-theme attribute', () => {
    render(<SearchBar />);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    const toggleBtn = screen.getByRole('button', { name: /toggle theme/i });
    fireEvent.click(toggleBtn);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');

    fireEvent.click(toggleBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  test('Expandable search bar starts collapsed, expands on click, and navigates on submit', () => {
    const { container } = render(<SearchBar />);

    const form = container.querySelector('.expandable-search');
    expect(form).toHaveClass('collapsed-search');

    const searchBtn = screen.getByRole('button', { name: /search books/i });
    fireEvent.click(searchBtn);

    expect(form).toHaveClass('expanded');
    const input = screen.getByLabelText(/search input/i);
    fireEvent.change(input, { target: { value: 'Fantasy' } });
    expect(input.value).toBe('Fantasy');

    fireEvent.submit(form);
    expect(mockNavigate).toHaveBeenCalledWith('/bookcatalog?search=Fantasy');
  });

  test('UserSideBar renders all navigation links and toggles collapsed state', () => {
    const toggleMock = jest.fn();
    const { container, rerender } = render(
      <UserSideBar isSidebarOpen={true} toggleSidebar={toggleMock} activePage="home" />
    );

    expect(container.querySelector('aside')).toHaveClass('sidebar');
    expect(container.querySelector('aside')).not.toHaveClass('collapsed');

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Books')).toBeInTheDocument();
    expect(screen.getByText('Wishlist')).toBeInTheDocument();
    expect(screen.getByText('Cart')).toBeInTheDocument();
    expect(screen.getByText('My Orders')).toBeInTheDocument();
    expect(screen.getByText('My Profile')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /toggle sidebar/i }));
    expect(toggleMock).toHaveBeenCalledTimes(1);

    rerender(
      <UserSideBar isSidebarOpen={false} toggleSidebar={toggleMock} activePage="home" />
    );
    expect(container.querySelector('aside')).toHaveClass('collapsed');
  });

  test('Admin SideBar renders admin links and logout button', () => {
    render(<SideBar isSidebarOpen={true} toggleSidebar={jest.fn()} activePage="admin" />);

    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Manage Users')).toBeInTheDocument();
    expect(screen.getByText('Manage Books')).toBeInTheDocument();
    expect(screen.getByText('Add Book')).toBeInTheDocument();
    expect(screen.getByText('Manage Orders')).toBeInTheDocument();
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });

  test('Footer renders with theme-aware classes and quick links', () => {
    const { container } = render(<Footer />);

    const footer = container.querySelector('footer');
    expect(footer).toHaveClass('footer', 'novelora-footer');
    expect(screen.getByText('NOVELORA')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument();
  });

  test('UserHomePage renders Navbar, Sidebar, Hero Banner, and Footer cleanly', async () => {
    const { container } = render(<UserHomePage />);

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalled();
    });

    expect(container.querySelector('nav.navbar')).toBeInTheDocument();
    expect(container.querySelector('aside.sidebar')).toBeInTheDocument();
    expect(container.querySelector('footer.novelora-footer')).toBeInTheDocument();
    expect(screen.getByText(/Timeless Stories\./i)).toBeInTheDocument();
    expect(screen.getByText(/Imagination\./i)).toBeInTheDocument();
  });

  test('ToastContainer renders golden toast notifications when toast.success is called', async () => {
    render(<ToastContainer position="bottom-right" autoClose={3000} />);

    act(() => {
      toast.success('User Role changed successfully!');
    });

    expect(await screen.findByText('User Role changed successfully!')).toBeInTheDocument();
  });

  test('OrderDetails renders order journey steps and Cancel Order button for active orders', async () => {
    axios.get.mockImplementation((url) => {
      if (url.includes('/orders/')) {
        return Promise.resolve({
          data: [
            {
              orderId: 12,
              bookId: 5,
              title: 'The Naturals',
              author: 'Jennifer Lynn Barnes',
              quantity: 1,
              price: 200,
              totalAmount: 250,
              orderStatus: 2,
              orderDate: '2026-12-01T10:00:00',
              imageUrl: 'cover.jpg',
            },
          ],
        });
      }
      return Promise.resolve({ data: {} });
    });

    render(<OrderDetails />);

    expect(await screen.findByText('Order #12')).toBeInTheDocument();
    expect(screen.getByText('Initiated')).toBeInTheDocument();
    expect(screen.getAllByText('Processing').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Transit')).toBeInTheDocument();
    expect(screen.getByText('Delivered')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel order/i })).toBeInTheDocument();
  });
});

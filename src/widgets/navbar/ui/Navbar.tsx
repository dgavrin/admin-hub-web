'use client';

import { useRouter } from 'next/navigation';
import {
  Navbar as BootstrapNavbar,
  NavbarBrand as BootstrapNavbarBrand,
  Button,
  Container,
} from 'react-bootstrap';

import { logout } from '@features/auth-by-credentials';
import { useAppDispatch } from '@shared/store/hooks';

export function Navbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <BootstrapNavbar bg="dark" data-bs-theme="dark" className="px-3">
      <Container fluid>
        <BootstrapNavbarBrand>Admin Hub</BootstrapNavbarBrand>
        <Button variant="outline-light" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </Container>
    </BootstrapNavbar>
  );
}

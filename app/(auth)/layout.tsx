import { ReactNode } from 'react';
import { Col, Container, Row } from 'react-bootstrap';

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <Container className="min-vh-100 d-flex align-items-center justify-content-center">
      <Row className="justify-content-center w-100">
        <Col xs={12} sm={8} md={6} lg={4}>
          {children}
        </Col>
      </Row>
    </Container>
  );
}

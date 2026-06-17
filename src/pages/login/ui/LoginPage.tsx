import {
  Card,
  CardBody,
  CardImg,
  CardTitle,
  Col,
  Container,
  Row,
} from 'react-bootstrap';

import { LoginForm } from '@features/auth-by-credentials/ui/LoginForm';

export function LoginPage() {
  return (
    <Container className="min-vh-100 d-flex align-items-center justify-content-center">
      <Row className="justify-content-center w-100">
        <Col xs={12} sm={8} md={6} lg={4}>
          <Card>
            <CardImg
              src="/background.webp"
              alt="Background"
              className="user-select-none"
            />
            <CardBody>
              <CardTitle className="mb-4 text-center">Sign in</CardTitle>
              <LoginForm />
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

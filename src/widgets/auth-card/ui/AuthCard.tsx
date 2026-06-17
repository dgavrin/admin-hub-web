import { ReactNode } from 'react';
import {
  Card,
  CardBody,
  CardFooter,
  CardImg,
  CardTitle,
} from 'react-bootstrap';

interface AuthCardProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCard({ title, children, footer }: AuthCardProps) {
  return (
    <Card>
      <CardImg
        src="/background.webp"
        alt="Background"
        className="user-select-none"
      />
      <CardBody>
        <CardTitle className="mb-4 text-center">{title}</CardTitle>
        {children}
      </CardBody>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
}

import { ReactNode } from 'react';
import { Button, ButtonProps, OverlayTrigger, Tooltip } from 'react-bootstrap';

interface IconButtonProps {
  icon: ReactNode;
  tooltip: string;
  disabled?: ButtonProps['disabled'];
  variant?: ButtonProps['variant'];
  onClick: ButtonProps['onClick'];
}

export function IconButton({
  icon,
  tooltip,
  disabled,
  variant = 'outline-secondary',
  onClick,
}: IconButtonProps) {
  return (
    <OverlayTrigger overlay={<Tooltip>{tooltip}</Tooltip>}>
      <span>
        <Button
          aria-label={tooltip}
          variant={variant}
          disabled={disabled}
          onClick={onClick}
        >
          {icon}
        </Button>
      </span>
    </OverlayTrigger>
  );
}

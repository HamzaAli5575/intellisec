// components/Icon.tsx
import { Icon as IconifyIcon } from '@iconify/react';

interface IconProps {
  icon: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function Icon({ icon, width = 24, height = 24, className }: IconProps) {
  return (
    <IconifyIcon
      icon={icon}
      width={width}
      height={height}
      className={className}
    />
  );
}
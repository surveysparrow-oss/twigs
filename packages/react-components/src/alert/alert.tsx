import React, { cloneElement, ComponentProps } from 'react';
import {
  AlertFillIcon,
  AlertIcon,
  CloseIcon,
  InfoIcon,
  TickCircleIcon,
  WarningIcon
} from '@sparrowengg/twigs-react-icons';
import { styled } from '../stitches.config';
import { Box } from '../box';
import { IconButton } from '../button';

const STATUSES = {
  info: { name: 'info', icon: InfoIcon },
  warning: { name: 'warning', icon: WarningIcon },
  success: { name: 'success', icon: TickCircleIcon },
  error: { name: 'error', icon: AlertIcon },
  neutral: { name: 'neutral', icon: InfoIcon },
  dark: { name: 'dark', icon: AlertFillIcon },
  light: { name: 'light', icon: InfoIcon }
};

const StyledCloseButton = styled(IconButton, {
  marginLeft: 'auto'
});

const StyledAlertDescription = styled(Box, {
  lineHeight: '$md'
});
const StyledAlertIcon = styled('span', {
  display: 'flex'
});

const StyledAlert = styled(Box, {
  display: 'flex',
  alignItems: 'start',
  width: '100%',
  borderWidth: '$xs',
  borderStyle: 'solid',
  color: '$text.neutral.strong',
  [`${StyledAlertDescription}`]: {
    flex: 1,
    minWidth: 0
  },
  variants: {
    size: {
      sm: {
        padding: 'calc($2 - $borderWidths$xs) calc($4 - $borderWidths$xs)',
        minHeight: '$8',
        alignItems: 'center',
        borderRadius: '$lg',
        [`${StyledAlertIcon}`]: {
          marginInlineEnd: '$4'
        },
        [`${StyledAlertDescription}`]: {
          fontSize: '$sm',
          lineHeight: '$sm'
        },
        [`${StyledCloseButton}`]: {
          height: '$5',
          width: '$5',
          marginInlineStart: '$4'
        }
      },
      md: {
        padding: 'calc($8 - $borderWidths$xs)',
        borderRadius: '$xl',
        [`${StyledAlertIcon}`]: {
          marginInlineEnd: '$4'
        },
        [`${StyledAlertDescription}`]: {
          fontSize: '$md',
          lineHeight: '$md'
        },
        [`${StyledCloseButton}`]: {
          height: '$6',
          width: '$6',
          marginInlineStart: '$4'
        }
      }
    },
    status: {
      [STATUSES.success.name]: {
        backgroundColor: '$bg.positive.subtle',
        borderColor: '$border.positive.default',
        [`${StyledAlertIcon} svg`]: {
          color: '$icon.positive.default'
        }
      },
      [STATUSES.info.name]: {
        backgroundColor: '$bg.accent.subtle',
        borderColor: '$border.accent.default',
        [`${StyledAlertIcon} svg`]: {
          color: '$icon.accent.default'
        }
      },
      [STATUSES.error.name]: {
        backgroundColor: '$bg.negative.subtle',
        borderColor: '$border.negative.subtle',
        [`${StyledAlertIcon} svg`]: {
          color: '$icon.negative.default'
        }
      },
      [STATUSES.warning.name]: {
        backgroundColor: '$bg.warning.subtle',
        borderColor: '$border.warning.subtle',
        [`${StyledAlertIcon} svg`]: {
          color: '$icon.warning.default'
        }
      },
      [STATUSES.neutral.name]: {
        backgroundColor: '$bg.neutral.surface.subtle',
        borderColor: '$border.neutral.default',
        [`${StyledAlertIcon} svg`]: {
          color: '$icon.neutral.subtle'
        }
      },
      [STATUSES.dark.name]: {
        backgroundColor: '$bg.support.surface.default',
        borderColor: 'transparent',
        color: '$text.on-color.default',
        [`${StyledAlertIcon} svg`]: {
          color: '$icon.on-color.default'
        }
      },
      [STATUSES.light.name]: {
        backgroundColor: '$bg.neutral.surface.default',
        borderColor: '$border.neutral.subtle',
        [`${StyledAlertIcon} svg`]: {
          color: '$icon.neutral.subtle'
        }
      }
    }
  },
  defaultVariants: {
    size: 'sm',
    status: STATUSES.info.name
  }
});

export type AlertProps = {
  children: React.ReactNode;
  closable?: boolean;
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  status: 'info' | 'error' | 'success' | 'warning' | 'neutral' | 'dark' | 'light';
  icon?: React.ReactElement;
} & ComponentProps<typeof StyledAlert>;

export const Alert = React.forwardRef<typeof StyledAlert, AlertProps>(
  (
    {
      closable,
      size = 'sm',
      onClose,
      status = 'info',
      children,
      icon,
      ...rest
    },
    ref
  ) => {
    const ValidAlertIcon = icon || STATUSES[status]?.icon;
    if (!ValidAlertIcon) {
      throw new Error(`Invalid status: ${status}`);
    }

    return (
      <StyledAlert role="alert" ref={ref} size={size} status={status} {...rest}>
        <StyledAlertIcon role="img" aria-label={`${status}-icon`}>
          {icon ? (
            cloneElement(icon)
          ) : (
            <ValidAlertIcon size={size === 'sm' ? 20 : 24} aria-hidden />
          )}
        </StyledAlertIcon>
        {children}
        {closable ? (
          <StyledCloseButton
            icon={<CloseIcon />}
            aria-label="close"
            color={status === 'dark' ? 'light' : 'default'}
            {...(onClose && { onClick: onClose })}
          />
        ) : null}
      </StyledAlert>
    );
  }
);

export const AlertDescription = StyledAlertDescription;

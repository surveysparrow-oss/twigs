import React, { ComponentProps } from 'react';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { styled } from '../stitches.config';
import { Box } from '../box';
import { AvatarBadge } from './avatar-badge';

const StyledImage = styled(AvatarPrimitive.Image, {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
});

const StyledFallback = styled(AvatarPrimitive.Fallback, {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'inherit',
  lineHeight: '$xs',
  fontWeight: '$7'
});

const StyledAvatar = styled(AvatarPrimitive.Root, {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  verticalAlign: 'middle',
  overflow: 'hidden',
  userSelect: 'none',
  position: 'relative',
  background:
    'linear-gradient($colors$bg.support.overlay.default, $colors$bg.support.overlay.default), $colors$bg.neutral.surface.default',
  color: '$text.support.default',
  variants: {
    size: {
      '5xl': {
        width: '$30',
        height: '$30',
        fontSize: '$4xl',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$lg',
          height: '$8',
          width: '$8'
        }
      },
      '4xl': {
        width: '$18',
        height: '$18',
        fontSize: '$xl',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$sm',
          height: '$6',
          width: '$6'
        }
      },
      '3xl': {
        width: '$16',
        height: '$16',
        fontSize: '$lg',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$sm',
          height: '$5',
          width: '$5'
        }
      },
      '2xl': {
        width: '$14',
        height: '$14',
        fontSize: '$lg',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$sm',
          height: '$5',
          width: '$5'
        }
      },
      xl: {
        width: '$12',
        height: '$12',
        fontSize: '$lg',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$sm',
          height: '$4',
          width: '$4'
        }
      },
      lg: {
        width: '$10',
        height: '$10',
        fontSize: '$md',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$sm',
          height: '$4',
          width: '$4'
        }
      },
      md: {
        width: '$8',
        height: '$8',
        fontSize: '$sm',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '1.5px',
          height: '11px',
          width: '11px'
        }
      },
      sm: {
        width: '$6',
        height: '$6',
        fontSize: '$xs',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$xs',
          height: '10px',
          width: '10px'
        }
      },
      xs: {
        width: '$5',
        height: '$5',
        fontSize: '$xxs',
        [`~ ${AvatarBadge}`]: {
          borderWidth: '$borderWidths$xs',
          height: '10px',
          width: '10px'
        }
      }
    },
    isAnonymous: {
      true: {
        border: '$borderWidths$sm dashed $colors$border.neutral.emphasis',
        background: '$bg.neutral.surface.subtle',
        color: '$text.neutral.default'
      }
    },
    rounded: {
      full: {
        borderRadius: '100%',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$round'
        }
      },
      '3xl': {
        borderRadius: '$3xl',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$3xl'
        }
      },
      '2xl': {
        borderRadius: '$2xl',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$2xl'
        }
      },
      xl: {
        borderRadius: '$xl',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$xl'
        }
      },
      lg: {
        borderRadius: '$lg',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$lg'
        }
      },
      md: {
        borderRadius: '$md',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$md'
        }
      },
      sm: {
        borderRadius: '$md',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$md'
        }
      },
      xs: {
        borderRadius: '$lg',
        [`& ${StyledImage}, & ${StyledFallback}`]: {
          borderRadius: '$lg'
        }
      }
    }
  },
  compoundVariants: [
    ...(['xs', 'sm', 'md'] as const).map((size) => ({
      size,
      isAnonymous: true,
      css: { borderWidth: '$xs' }
    })),
    ...(['lg', 'xl', '2xl', '3xl'] as const).map((size) => ({
      size,
      isAnonymous: true,
      css: { borderWidth: '1.5px' }
    })),
    {
      size: '3xl',
      rounded: 'full',
      css: {
        [`~ ${AvatarBadge}`]: {
          transform: 'translate(-40%, -10%)'
        }
      }
    }
  ],
  defaultVariants: {
    size: 'sm',
    rounded: 'full'
  }
});

const getFallbackInitials = (name: string): string => {
  const [firstName, lastName] = name.split(' ');
  return `${firstName ? firstName.charAt(0).toUpperCase() : ''}${
    lastName ? lastName.charAt(0).toUpperCase() : ''
  }`;
};

export interface AvatarBaseProps {
  src?: string;
  fallbackDelay?: number;
  name?: string;
}

export type AvatarProps = AvatarBaseProps & ComponentProps<typeof StyledAvatar>;

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      fallbackDelay = 0, name, src, children, isAnonymous, ...rest
    },
    ref
  ) => {
    return (
      <Box
        css={{
          position: 'relative',
          height: 'fit-content',
          width: 'fit-content',
          display: 'inline-block'
        }}
      >
        <StyledAvatar isAnonymous={isAnonymous} {...rest} ref={ref}>
          <StyledImage src={src} alt={name} />
          <StyledFallback delayMs={fallbackDelay}>
            {name ? getFallbackInitials(name) : null}
            {!name && isAnonymous === true ? '?' : null}
          </StyledFallback>
        </StyledAvatar>
        {children && children}
      </Box>
    );
  }
);

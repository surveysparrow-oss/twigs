import React, { ComponentProps } from 'react';
import { styled } from '../stitches.config';
import { Avatar } from './avatar';

type OmitAvatarProps = 'isAnonymous' | 'src' | 'name';

export type AvatarGroupProps = {
  limit?: number | null;
  limitExceededLabel?: string;
  limitExceededFormatter?: (extraAvatarsCount: number) => React.ReactNode;
  children: React.ReactElement | React.ReactElement[];
} & Omit<ComponentProps<typeof Avatar>, OmitAvatarProps> &
  React.HTMLAttributes<HTMLDivElement> & {
    as?: React.ElementType;
  };

const AvatarOverlayText = styled('span', {
  height: '100%',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 3,
  color: '$text.on-color.default',
  position: 'absolute',
  left: 0,
  top: 0,
  letterSpacing: '.1px',
  fontWeight: '$7',
  variants: {
    size: {
      '5xl': {
        fontSize: '$4xl'
      },
      '4xl': {
        fontSize: '$xl'
      },
      '3xl': {
        fontSize: '$sm'
      },
      '2xl': {
        fontSize: '$sm'
      },
      xl: {
        fontSize: '$sm'
      },
      lg: {
        fontSize: '$sm'
      },
      md: {
        fontSize: '$xs'
      },
      sm: {
        fontSize: '$xxs'
      },
      xs: {
        fontSize: '$xxs'
      }
    }
  }
});

const AvatarNestedItem = styled('div', {
  borderColor: '$bg.neutral.surface.default',
  borderStyle: 'solid',
  borderRadius: '100%',
  zIndex: 0,
  borderWidth: '$sm',
  marginLeft: '-$sizes$5',
  variants: {
    size: {
      '5xl': {
        borderWidth: '5px',
        marginLeft: '-$sizes$6'
      },
      '4xl': {
        borderWidth: '4px',
        marginLeft: '-$sizes$6'
      },
      '3xl': {
        borderWidth: '4px',
        marginLeft: '-$sizes$10'
      },
      '2xl': {
        borderWidth: '4px',
        marginLeft: '-$sizes$9'
      },
      xl: {
        borderWidth: '4px',
        marginLeft: '-$sizes$8'
      },
      lg: {
        borderWidth: '2px',
        marginLeft: '-$sizes$6'
      },
      md: {
        borderWidth: '2px',
        marginLeft: '-$sizes$5'
      },
      sm: {
        borderWidth: '1px',
        marginLeft: '-14px'
      },
      xs: {
        borderWidth: '1px',
        marginLeft: '-10px'
      }
    },
    isFirst: {
      true: {
        marginLeft: '0 !important'
      }
    }
  },
  defaultVariants: {
    size: 'sm'
  }
});

const StyledAvatarGroup = styled('div', {
  display: 'flex',
  flexDirection: 'row',
  variants: {
    rounded: {
      full: {
        '*': {
          borderRadius: '100%'
        }
      },
      '3xl': {
        '*': {
          borderRadius: '$3xl'
        }
      },
      '2xl': {
        '*': {
          borderRadius: '$2xl'
        }
      },
      xl: {
        '*': {
          borderRadius: '$xl'
        }
      },
      lg: {
        '*': {
          borderRadius: '$lg'
        }
      },
      md: {
        '*': {
          borderRadius: '$md'
        }
      },
      sm: {
        '*': {
          borderRadius: '$md'
        }
      },
      xs: {
        '*': {
          borderRadius: '$lg'
        }
      }
    }
  },
  defaultVariants: {
    rounded: 'full'
  }
});

export const AvatarGroup = React.forwardRef<typeof StyledAvatarGroup, AvatarGroupProps>(
  (
    {
      limit = 0,
      limitExceededLabel,
      limitExceededFormatter,
      size,
      children,
      rounded,
      ...rest
    },
    ref
  ) => {
    let avatars = children || [];
    if (!Array.isArray(avatars)) {
      avatars = [avatars];
    }
    const avatarCount = avatars.length || 0;
    const avatarLimit = limit || avatarCount;
    const extraAvatarsCount = avatarCount - avatarLimit;
    let limitExceededText: React.ReactNode = null;
    if (extraAvatarsCount > 0) {
      limitExceededText = limitExceededFormatter
        ? limitExceededFormatter(extraAvatarsCount)
        : limitExceededLabel || `+${Math.min(extraAvatarsCount, 99)}`;
    }

    const renderAvatars = avatars
      .slice(0, avatarLimit)
      .map((child: React.ReactElement, index: number): React.ReactNode => {
        const isFirstChild = index === 0;
        const childProps = {
          size,
          rounded,
          ...child.props
        };
        return (
          <AvatarNestedItem
            size={size}
            isFirst={isFirstChild}
            key={child.key}
          >
            {React.cloneElement(child, childProps)}
          </AvatarNestedItem>
        );
      });

    return (
      <StyledAvatarGroup ref={ref} {...rest} role="group" rounded={rounded}>
        {renderAvatars}

        {extraAvatarsCount > 0 ? (
          <AvatarNestedItem size={size}>
            <Avatar
              size={size}
              rounded={rounded}
              css={{ background: '$bg.inverse.strong' }}
            >
              <AvatarOverlayText size={size}>{limitExceededText}</AvatarOverlayText>
            </Avatar>
          </AvatarNestedItem>
        ) : null}
      </StyledAvatarGroup>
    );
  }
);

import { prefixClassName } from '@src/utils';
import clsx from 'clsx';
import React, { ComponentProps, ReactElement } from 'react';
import { Box } from '../box';
import { styled } from '../stitches.config';
import { forwardRefWithAs, StyledOwnProps } from '../utils/polymorphic';

const CLASSNAMES = {
  inputContainer: prefixClassName('input-container'),
  input: prefixClassName('input'),
  inputWithLeftIcon: prefixClassName('input--with-left-icon'),
  inputWithRightIcon: prefixClassName('input--with-right-icon')
};

const StyledInput = styled('input', {
  width: '100%',
  color: '$text.neutral.strong',
  borderWidth: '$xs',
  borderStyle: 'solid',
  borderColor: 'transparent',
  transition: 'all $transitions$2, outline 0s, outline-offset 0s',
  '&::placeholder': {
    color: '$text.neutral.muted'
  },
  '&:hover:not(:disabled), &:focus, &:active:not(:disabled)': {
    background: '$bg.neutral.surface.default',
    borderWidth: '$xs',
    borderStyle: 'solid',
    borderColor: '$border.neutral.muted'
  },
  '&:focus, &:active:not(:disabled)': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.focus.default',
    outlineOffset: '2px',
    background: '$bg.neutral.surface.default'
  },
  '&:disabled': {
    color: '$text.neutral.strong',
    backgroundColor: '$bg.support.overlay.subtle',
    cursor: 'not-allowed',
    borderWidth: '$xs',
    borderStyle: 'solid',
    borderColor: '$border.neutral.default',
    opacity: 0.6,

    '&:hover': {
      boxShadow: 'none'
    }
  },
  '&.focused-state': {
    borderWidth: '$xs',
    borderStyle: 'solid',
    borderColor: '$border.neutral.muted',
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.focus.default',
    outlineOffset: '2px',
    background: '$bg.neutral.surface.default'
  },
  variants: {
    size: {
      xl: {
        height: '$12',
        borderRadius: '$xl',
        padding: '$6',
        fontSize: '$md',

        [`&.${CLASSNAMES.inputWithLeftIcon}`]: {
          paddingInlineStart: '$18'
        },

        [`&.${CLASSNAMES.inputWithRightIcon}`]: {
          paddingInlineEnd: '$18'
        }
      },
      lg: {
        height: '$10',
        borderRadius: '$lg',
        padding: '$5 $6',
        fontSize: '$sm',

        [`&.${CLASSNAMES.inputWithLeftIcon}`]: {
          paddingInlineStart: '$18'
        },

        [`&.${CLASSNAMES.inputWithRightIcon}`]: {
          paddingInlineEnd: '$18'
        }
      },
      md: {
        height: '$8',
        borderRadius: '$lg',
        padding: '$3 $4',
        fontSize: '$sm',

        [`&.${CLASSNAMES.inputWithLeftIcon}`]: {
          paddingInlineStart: '$14'
        },

        [`&.${CLASSNAMES.inputWithRightIcon}`]: {
          paddingInlineEnd: '$14'
        }
      },
      sm: {
        height: '$7',
        borderRadius: '$sm',
        padding: '$2 $4',
        fontSize: '$xs',

        [`&.${CLASSNAMES.inputWithLeftIcon}`]: {
          paddingInlineStart: '$13'
        },

        [`&.${CLASSNAMES.inputWithRightIcon}`]: {
          paddingInlineEnd: '$13'
        }
      }
    },
    variant: {
      default: {
        background: '$bg.neutral.surface.default',
        borderWidth: '$xs',
        borderStyle: 'solid',
        borderColor: '$border.neutral.default',
        '&:hover:not(:disabled), &:focus, &:active:not(:disabled)': {
          borderWidth: '$xs',
          borderStyle: 'solid',
          borderColor: '$border.neutral.muted'
        }
      },
      filled: {
        backgroundColor: '$bg.support.overlay.subtle'
      }
    }
  },
  defaultVariants: {
    size: 'md',
    variant: 'default'
  }
});

function getInputPadding(
  size: string | { '@initial'?: 'sm' | 'md' | 'lg' | 'xl' }
) {
  switch (size) {
    case 'lg':
      return '$18';
    case 'md':
      return '$14';
    case 'sm':
      return '$13';
    default:
      return '$18';
  }
}

export interface InputBaseProps {
  leftIcon?: ReactElement;
  rightIcon?: ReactElement;
  rightElement?: ReactElement;
  leftElement?: ReactElement;
  errorBorder?: boolean;
  // eslint-disable-next-line no-unused-vars
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export type InputProps = InputBaseProps &
  Omit<ComponentProps<typeof StyledInput>, 'onChange'> &
  Omit<React.HTMLAttributes<HTMLInputElement>, 'onChange'> & {
    as?: React.ElementType;
  };

const IconContainer = styled(Box, {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '$icon.neutral.subtle',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: '2',
  pointerEvents: 'none',
  variants: {
    size: {
      xl: {
        width: '$5',
        height: '$5',
        '& svg': {
          width: '100%',
          height: '100%'
        }
      },
      lg: {
        width: '$5',
        height: '$5',
        '& svg': {
          width: '100%',
          height: '100%'
        }
      },
      md: {
        width: '$4',
        height: '$4',
        '& svg': {
          width: '$4',
          height: '$4'
        }
      },
      sm: {
        width: '14px',
        height: '14px',

        '& svg': {
          width: '14px',
          height: '14px'
        }
      }
    },
    position: {
      left: {},
      right: {}
    }
  },
  compoundVariants: [
    {
      position: 'left',
      size: 'sm',
      css: {
        left: '$4'
      }
    },
    {
      position: 'left',
      size: 'md',
      css: {
        left: '$4'
      }
    },
    {
      position: 'left',
      size: 'lg',
      css: {
        left: '$6'
      }
    },
    {
      position: 'left',
      size: 'xl',
      css: {
        left: '$6'
      }
    },
    {
      position: 'right',
      size: 'sm',
      css: {
        right: '$4'
      }
    },
    {
      position: 'right',
      size: 'md',
      css: {
        right: '$4'
      }
    },
    {
      position: 'right',
      size: 'lg',
      css: {
        right: '$6'
      }
    },
    {
      position: 'right',
      size: 'xl',
      css: {
        right: '$6'
      }
    }
  ]
});

const AddonContainer = styled(Box, {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  variants: {
    position: {
      right: {
        right: 0
      },
      left: {
        left: 0
      }
    }
  }
});

export const errorBorderStyles = {
  boxShadow: '$colors$border.negative.strong 0px 1px 0px 0px',
  borderBottomWidth: '0',
  '&:not(:disabled):hover': {
    borderBottomWidth: '0'
  },
  '&:focus,&:active': {
    borderBottom: '0'
  }
};

/** `onChange` is left out, so that with `as` it takes the event of that element, e.g. a textarea. */
type InputOwnProps = Omit<InputBaseProps, 'onChange'> & StyledOwnProps<typeof StyledInput>;

export const Input = forwardRefWithAs<HTMLInputElement, InputProps, InputOwnProps>(
  (
    {
      size = 'md',
      leftIcon,
      rightIcon,
      css,
      rightElement,
      leftElement,
      errorBorder = false,
      ...rest
    },
    ref
  ) => {
    const inputPaddingValue = getInputPadding(size);
    if (leftIcon || rightIcon || rightElement || leftElement) {
      return (
        <Box
          css={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            ...css
          }}
          className={CLASSNAMES.inputContainer}
        >
          {leftIcon && (
            <IconContainer size={size} position="left">
              {React.cloneElement(leftIcon)}
            </IconContainer>
          )}

          {leftElement && (
            <AddonContainer
              position="left"
              className={prefixClassName('input__addon--left')}
            >
              {React.cloneElement(leftElement)}
            </AddonContainer>
          )}

          <StyledInput
            ref={ref}
            size={size}
            data-testid="input"
            css={{
              ...(leftIcon && { paddingInlineStart: inputPaddingValue }),
              ...(rightIcon && { paddingInlineEnd: inputPaddingValue }),
              ...(errorBorder && {
                ...errorBorderStyles
              })
            }}
            {...rest}
            className={clsx(CLASSNAMES.input, rest.className, {
              [CLASSNAMES.inputWithLeftIcon]: !!leftIcon,
              [CLASSNAMES.inputWithRightIcon]: !!rightIcon
            })}
          />
          {rightIcon && (
            <IconContainer
              size={size}
              position="right"
            >
              {React.cloneElement(rightIcon)}
            </IconContainer>
          )}

          {rightElement && (
            <AddonContainer
              position="right"
              className={prefixClassName('input__addon--right')}
            >
              {React.cloneElement(rightElement)}
            </AddonContainer>
          )}
        </Box>
      );
    }
    return (
      <StyledInput
        ref={ref}
        size={size}
        data-testid="input"
        {...rest}
        css={{ ...css, ...(errorBorder && { ...errorBorderStyles }) }}
      />
    );
  }
);

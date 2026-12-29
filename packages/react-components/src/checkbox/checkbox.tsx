import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import React, {
  ComponentProps,
  ReactNode,
  forwardRef,
  useId
} from 'react';
import { Flex } from '../flex';
import { styled } from '../stitches.config';

const TickIcon = () => {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 3.25L4.5 8.75L2 6.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

const HorizontalLineIcon = () => {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 6H3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

const StyledCheckbox = styled(CheckboxPrimitive.Root, {
  backgroundColor: '$bg.neutral.surface.default',
  borderRadius: '$sm',
  display: 'flex',
  alignItems: 'center',
  flexShrink: '0',
  justifyContent: 'center',
  border: '$borderWidths$xs solid $border.neutral.muted',
  transition: 'all $transitions$2, outline 0s, outline-offset 0s',
  cursor: 'pointer',

  '&:disabled': {
    cursor: 'not-allowed',
    opacity: 0.4
  },
  '&[data-state="unchecked"]:hover:not(:disabled)': { border: '$borderWidths$xs solid $border.neutral.emphasis' },
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.focus.default',
    outlineOffset: '2px'
  },
  '&:active, &[data-state="checked"], &[data-state="indeterminate"]': {
    background: '$bg.support.surface.default',
    border: '$borderWidths$xs solid transparent'
  },
  '& .check-icon': {
    display: 'none'
  },
  '&[data-state="checked"]': {
    '.check-icon': {
      display: 'flex'
    }
  },
  variants: {
    size: {
      sm: {
        width: '$4',
        height: '$4',
        '& svg': {
          width: '$3',
          height: '$3'
        }
      },
      md: {
        width: '$5',
        height: '$5',
        '& svg': {
          width: '$4',
          height: '$4'
        }
      }
    }
  },
  defaultVariants: {
    size: 'sm'
  }
});

const StyledCheckIconContainer = styled('span', {
  display: 'flex',
  alignItems: 'center'
});

const StyledIndicator = styled(CheckboxPrimitive.Indicator, {
  color: '$icon.on-color.default',
  display: 'flex'
});

const StyledLabelContainer = styled('label', {
  display: 'inline-flex',
  paddingInlineStart: '$4'
});

type OmitProps = 'onCheckedChange' | 'onChange';

export type CheckboxBaseProps = {
  checked?: boolean | 'indeterminate';
  children?: ReactNode;
  // eslint-disable-next-line no-unused-vars
  onChange?: (checked: boolean | 'indeterminate') => void;
  required?: boolean;
  disabled?: boolean;
  containerRef?: React.Ref<HTMLDivElement>;
};

export type CheckboxProps = CheckboxBaseProps &
  Omit<ComponentProps<typeof StyledCheckbox>, OmitProps> &
  Omit<ComponentProps<typeof StyledIndicator>, OmitProps> &
  Omit<React.HTMLAttributes<HTMLInputElement>, OmitProps> & {
    as?: React.ElementType;
  };

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(({
  checked,
  disabled,
  required,
  onChange,
  children,
  id,
  containerRef,
  ...rest
}, ref) => {
  const isIndeterminate = checked === 'indeterminate';
  const uniqueId = id || useId();
  return (
    <Flex alignItems="center" ref={containerRef as any}>
      <StyledCheckbox
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
        required={required}
        id={uniqueId}
        {...(isIndeterminate && { 'data-state': 'indeterminate' })}
        {...rest}
        ref={ref}
      >
        <StyledIndicator
          {...(isIndeterminate && { 'data-state': 'indeterminate' })}
        >
          <StyledCheckIconContainer className="check-icon">
            <TickIcon />
          </StyledCheckIconContainer>
          {isIndeterminate && <HorizontalLineIcon />}
        </StyledIndicator>
      </StyledCheckbox>
      {children && (
        <StyledLabelContainer htmlFor={uniqueId}>
          {children}
        </StyledLabelContainer>
      )}
    </Flex>
  );
});

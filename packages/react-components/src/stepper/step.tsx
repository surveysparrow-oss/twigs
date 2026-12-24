import React from 'react';
import { TickIcon } from '@sparrowengg/twigs-react-icons';
import { styled } from '../stitches.config';
import { Flex } from '../flex';
import { Text } from '../text';

const StyledContainer = styled(Flex, {
  gap: '$4',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '$7',
  backgroundColor: '$bg.accent.subtle',
  borderBottomStyle: 'solid',
  borderBottomWidth: '$xs',
  borderColor: '$border.accent.subtle'
});

const StyledCounter = styled(Text, {
  // 20px circle with a 1px border outside it
  height: 'calc($sizes$5 + 2 * $borderWidths$xs)',
  width: 'calc($sizes$5 + 2 * $borderWidths$xs)',
  flexShrink: 0,
  color: '$text.neutral.muted',
  borderWidth: '$xs',
  borderStyle: 'solid',
  borderColor: '$border.neutral.emphasis',
  borderRadius: '$round',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
});

const StyledStep = styled('button', {
  background: 'transparent',
  border: 'none',
  borderBottomStyle: 'solid',
  borderBottomWidth: '$xs',
  borderColor: 'transparent',
  height: '$11',
  display: 'flex',
  gap: '$4',
  alignItems: 'center',
  justifyContent: 'center',
  color: '$text.neutral.default',
  fontWeight: '$7',
  fontSize: '$sm',
  lineHeight: '$sm',
  padding: '0px $4 !important',
  [`& ${StyledCounter}`]: {
    fontSize: '$xs',
    lineHeight: '$xs',
    fontWeight: '$7'
  },
  '&:disabled': {
    color: '$text.neutral.disabled',
    cursor: 'not-allowed',
    [`& ${StyledCounter}`]: {
      color: '$text.neutral.disabled',
      borderColor: '$border.support.default'
    }
  },
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.focus.default',
    outlineOffset: '2px'
  },
  variants: {
    active: {
      true: {
        borderColor: '$border.accent.strong',
        color: '$text.accent.default',
        [`& ${StyledCounter}`]: {
          borderColor: '$border.accent.strong',
          color: '$text.accent.default'
        }
      }
    },
    completed: {
      true: {
        color: '$text.neutral.muted',
        [`& ${StyledCounter}`]: {
          backgroundColor: '$bg.support.surface.default',
          borderColor: '$border.neutral.emphasis',
          color: '$icon.on-color.default'
        }
      }
    },
    cursor: {
      pointer: {
        cursor: 'pointer',
        '&:hover:not(:disabled)': {
          color: '$text.neutral.strong'
        }
      },
      default: {
        cursor: 'default'
      }
    }
  },
  compoundVariants: [
    {
      active: true,
      cursor: 'pointer',
      css: {
        '&:hover:not(:disabled)': {
          color: '$text.accent.default'
        }
      }
    }
  ]
});

type StepperCountProps = {
  completed: boolean;
  label: number;
};

const StepperCount = ({ completed, label }: StepperCountProps) => {
  return (
    <StyledCounter>
      {completed ? <TickIcon size={14} color="currentColor" /> : label}
    </StyledCounter>
  );
};

export const Step = StyledStep;
export const Container = StyledContainer;
export { StepperCount };

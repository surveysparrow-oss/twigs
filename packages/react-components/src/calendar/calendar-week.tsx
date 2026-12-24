import { styled } from '../stitches.config';
import { Box } from '../box';

export const Week = styled('span', {
  height: '$5',
  width: '$10',
  fontSize: '$sm',
  lineHeight: '$sm',
  fontWeight: '$5',
  textAlign: 'center',
  color: '$text.neutral.default'
});

export const WeekContainer = styled(Box, {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  borderBottom: '1px solid $border.neutral.subtle',
  height: '$11',

  variants: {
    calendarSize: {
      lg: {
        height: '$11'
      },
      md: {
        height: '$8',
        [`& ${Week}`]: {
          fontSize: '$xs',
          lineHeight: '$xs'
        }
      },
      sm: {
        height: '$8',
        [`& ${Week}`]: {
          fontSize: '$xs',
          lineHeight: '$xs'
        }
      }
    }
  },

  defaultVariants: {
    calendarSize: 'lg'
  }
});

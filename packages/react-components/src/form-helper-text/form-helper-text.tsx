import React, { ComponentProps } from 'react';
import { styled } from '../stitches.config';
import { Text, TextOwnProps } from '../text';
import { forwardRefWithAs, StyledOwnProps } from '../utils/polymorphic';

const StyledFormHelperText = styled(Text, {
  color: '$text.neutral.muted',
  fontWeight: '$4',
  variants: {
    color: {
      error: {
        color: '$text.negative.default'
      },
      info: {
        color: '$text.neutral.muted'
      }
    }
  },
  defaultVariants: {
    color: 'info'
  }
});

export type FormHelperTextProps = ComponentProps<typeof StyledFormHelperText> & {
  as?: React.ElementType;
};

export const FormHelperText = forwardRefWithAs<
  HTMLParagraphElement,
  FormHelperTextProps,
  StyledOwnProps<typeof StyledFormHelperText> & TextOwnProps
>(({ css, children, ...rest }, ref) => {
  return (
    <StyledFormHelperText
      size="xs"
      css={css}
      data-testid="helper-text"
      {...rest}
      ref={ref}
    >
      {children}
    </StyledFormHelperText>
  );
});

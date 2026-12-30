import React, { ComponentProps } from 'react';
import { styled } from '../stitches.config';
import { forwardRefWithAs, StyledOwnProps } from '../utils/polymorphic';

const StyledBox = styled('div', {});

export type BoxOwnProps = StyledOwnProps<typeof StyledBox>;

export type BoxProps = ComponentProps<typeof StyledBox> &
  React.HTMLAttributes<HTMLDivElement> & {
    as?: React.ElementType;
  };

export const Box = forwardRefWithAs<HTMLDivElement, BoxProps, BoxOwnProps>(
  ({ children, ...rest }, ref) => {
    return (
      <StyledBox data-testid="box" ref={ref} {...rest}>
        {children}
      </StyledBox>
    );
  }
);

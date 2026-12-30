import React from 'react';
import { styled } from '../stitches.config';
import { Box, BoxOwnProps, BoxProps } from '../box';
import { forwardRefWithAs } from '../utils/polymorphic';

const StyledBox = styled(Box, {});

type FlexLayoutProps = {
  flexDirection?: React.CSSProperties['flexDirection'];
  justifyContent?: React.CSSProperties['justifyContent'];
  alignItems?: React.CSSProperties['alignItems'];
  alignContent?: React.CSSProperties['alignContent'];
  justifyItems?: React.CSSProperties['justifyItems'];
  wrap?: React.CSSProperties['flexWrap'];
  grow?: React.CSSProperties['flexGrow'];
  gap?: React.CSSProperties['gap'];
  shrink?: React.CSSProperties['flexShrink'];
  flow?: React.CSSProperties['flexFlow'];
  basis?: React.CSSProperties['flexBasis'];
};

export type FlexProps = FlexLayoutProps & BoxProps;

export const Flex = forwardRefWithAs<HTMLDivElement, FlexProps, FlexLayoutProps & BoxOwnProps>(
  (
    {
      children,
      flexDirection,
      justifyContent,
      justifyItems,
      alignContent,
      alignItems,
      gap,
      wrap,
      shrink,
      css,
      grow,
      flow,
      basis,
      ...rest
    },
    ref
  ) => {
    return (
      <StyledBox
        css={{
          display: 'flex',
          flexDirection,
          justifyContent,
          justifyItems,
          alignContent,
          alignItems,
          gap,
          flexShrink: shrink,
          flexWrap: wrap,
          flexGrow: grow,
          flexFlow: flow,
          flexBasis: basis,
          ...css
        }}
        data-testid="flex"
        {...rest}
        ref={ref}
      >
        {children}
      </StyledBox>
    );
  }
);

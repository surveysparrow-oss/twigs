import React, { ComponentProps } from 'react';
import { Alert } from '../../alert';
import { AvatarGroup } from '../../avatar';
import { Box } from '../../box';
import { Button, IconButton } from '../../button';
import { Chip } from '../../chip';
import { Flex } from '../../flex';
import { FormHelperText } from '../../form-helper-text';
import { FormLabel } from '../../form-label';
import { Grid } from '../../grid';
import { Heading } from '../../heading';
import { Input } from '../../input';
import { Text } from '../../text';
import { styled } from '../../stitches.config';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<Check extends true> = Check;

const RouterLink = ({ to, children }: { to: string; children?: React.ReactNode }) => <a href={to}>{children}</a>;
const dynamicTag = 'section' as React.ElementType;
const StyledFlex = styled(Flex, { variants: { tone: { quiet: { opacity: 0.5 } } } });
const StyledBox = styled(Box, { color: '$text.neutral.default' });
const StyledButton = styled(Button, { minWidth: '$10' });
const buttonRef = React.createRef<HTMLButtonElement>();
const imageRef = React.createRef<HTMLImageElement>();
const divRef = React.createRef<HTMLDivElement>();
const anchorRef = React.createRef<HTMLAnchorElement>();
const textareaRef = React.createRef<HTMLTextAreaElement>();
const labelRef = React.createRef<HTMLLabelElement>();
const paragraphRef = React.createRef<HTMLParagraphElement>();

export const accepted = (
  <>
    <Box css={{ color: '$primary500' }} onClick={() => {}} ref={divRef} id="a" />
    <Box as="img" src="a.png" alt="" ref={imageRef} css={{ width: '$4' }} />
    <Box as="a" href="/x" target="_blank" />
    <Box as={RouterLink} to="/x" css={{ color: '$primary500' }} />
    <Box as={dynamicTag} id="a" onClick={() => {}} />
    <Box as="button" type="submit" ref={buttonRef} onClick={(event) => event.currentTarget.form} />
    <Box onClick={(event) => event.currentTarget.align} />

    <Flex gap="$4" alignItems="center" />
    <Flex as="button" type="submit" disabled onClick={(event) => event.currentTarget.form} gap="$2" />
    <Flex as="form" onSubmit={() => {}} flexDirection="column" css={{ color: '$primary500' }} />

    <Text size="sm" weight="bold" truncate showLines={2} />
    <Text as="label" htmlFor="field" size="xs" weight="medium" truncate showLines={1} />
    <Text as="span" />

    <Heading size="h3" />
    <Heading as="h2" size="h4" weight="medium" />
    <Heading as="label" htmlFor="field" />

    <Grid templateColumns="1fr 1fr" gap={[2, 2]} />
    <Grid as="ul" templateColumns="1fr 1fr" repeat="fill" />
    <Grid as="form" onSubmit={() => {}} width={200} css={{ color: '$primary500' }} />

    <Button size="sm" color="primary" variant="solid" type="submit" loading />
    <Button as="a" href="/x" target="_blank" ref={anchorRef} size="sm" color="secondary" variant="ghost" />
    <Button as={RouterLink} to="/x" color="secondary" leftIcon={<span />} />

    <Input size="md" variant="filled" leftIcon={<span />} onChange={(event) => event.target.value} />
    <Input
      as="textarea"
      rows={3}
      ref={textareaRef}
      variant="filled"
      errorBorder
      onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => event.target.value}
    />

    <FormLabel size="xs" htmlFor="field" requiredIndicator info="help" ref={labelRef} />
    <FormLabel as="span" size="sm" rightAddon={<span />} />

    <FormHelperText color="error" ref={paragraphRef} />
    <FormHelperText as="span" color="info" size="sm" />

    <StyledFlex tone="quiet" gap="$2" css={{ color: '$primary500' }} />
    <StyledBox as="button" type="submit" ref={buttonRef} />
    <StyledBox id="b" onClick={() => {}} />
    <StyledButton size="sm" loading />
    <StyledBox as="a" href="/x" />
    <StyledBox onClick={(event) => event.currentTarget.align} />
  </>
);

export const rejected = (
  <>
    {/* @ts-expect-error a div has no src */}
    <Box src="a.png" />
    {/* @ts-expect-error an anchor has no src */}
    <Box as="a" src="a.png" />
    {/* @ts-expect-error not a prop of any element */}
    <Flex notARealProp={123} />
    {/* @ts-expect-error not a prop of a button */}
    <Flex as="button" notARealProp={123} />
    {/* @ts-expect-error the size variant keeps its own values */}
    <Text as="label" size="huge" />
    {/* @ts-expect-error a paragraph has no htmlFor */}
    <Text htmlFor="field" />
    {/* @ts-expect-error a button has no href */}
    <Button href="/x" />
    {/* @ts-expect-error the variant keeps its own values */}
    <Button as="a" href="/x" variant="loud" />
    {/* @ts-expect-error the ref follows `as`: an image is not a div */}
    <Box as="img" ref={divRef} />
    {/* @ts-expect-error the ref follows `as`: a button is not a div */}
    <Flex as="button" ref={divRef} />
    {/* @ts-expect-error without `as`, the ref is the default element */}
    <Box ref={buttonRef} />
    {/* @ts-expect-error a list has no href */}
    <Grid as="ul" href="/x" />
    {/* @ts-expect-error a component given as `as` keeps its required props */}
    <Box as={RouterLink} />
    {/* @ts-expect-error the ref follows `as`: a textarea is not an input */}
    <Input as="textarea" ref={React.createRef<HTMLInputElement>()} />
    {/* @ts-expect-error the size variant keeps its own values */}
    <Input as="textarea" size="huge" />
    {/* @ts-expect-error a span has no htmlFor */}
    <FormLabel as="span" htmlFor="field" />
    {/* @ts-expect-error the color variant keeps its own values */}
    <FormHelperText as="span" color="loud" />
    {/* @ts-expect-error a wrapper made with styled() still checks its props */}
    <StyledFlex notARealProp={123} />
    {/* @ts-expect-error a wrapper made with styled() keeps its own variant values */}
    <StyledFlex tone="loud" />
  </>
);

export type Checks = [
  Expect<Equal<React.ElementRef<typeof Box>, HTMLDivElement>>,
  Expect<Equal<React.ElementRef<typeof Button>, HTMLButtonElement>>,
  Expect<Equal<React.ElementRef<typeof Grid>, HTMLDivElement>>,
  Expect<Equal<React.ElementRef<typeof IconButton>, HTMLButtonElement>>,
  Expect<Equal<React.ElementRef<typeof Chip>, HTMLDivElement>>,
  Expect<Equal<React.ElementRef<typeof Alert>, HTMLDivElement>>,
  Expect<Equal<React.ElementRef<typeof AvatarGroup>, HTMLDivElement>>,
  Expect<Equal<React.ElementRef<typeof Input>, HTMLInputElement>>,
  Expect<Equal<React.ElementRef<typeof FormLabel>, HTMLLabelElement>>,
  Expect<Equal<React.ElementRef<typeof FormHelperText>, HTMLParagraphElement>>,
  Expect<Equal<ComponentProps<typeof Flex>['gap'], React.CSSProperties['gap']>>,
  Expect<Equal<ComponentProps<typeof Text>['as'], React.ElementType | undefined>>,
  Expect<Equal<ComponentProps<typeof Button>['leftIcon'], React.ReactElement | undefined>>
];

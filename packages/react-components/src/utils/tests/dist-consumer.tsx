/**
 * Type-checks the built `dist/index.d.ts` the way an app does (`moduleResolution: bundler`, `skipLibCheck`).
 * The source can be correctly typed while the built file is not: if an import inside it fails to resolve,
 * the props silently become `any`. The `@ts-expect-error` lines below fail the check when that happens.
 * Run `yarn build` first, then `yarn test:dist-types`. It checks twice, with `strict` on and off, because
 * some apps are not strict.
 */
import React, { ComponentProps } from 'react';
import {
  Alert, AvatarGroup, Box, Button, Chip, Flex, FormHelperText, FormLabel, Grid, Heading, IconButton, Input, Text, styled
} from '@sparrowengg/twigs-react';

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<Check extends true> = Check;

const StyledFlex = styled(Flex, { variants: { tone: { quiet: { opacity: 0.5 } } } });
const buttonRef = React.createRef<HTMLButtonElement>();
const divRef = React.createRef<HTMLDivElement>();

export const accepted = (
  <>
    <Box css={{ color: '$primary500' }} ref={divRef} />
    <Box as="img" src="a.png" alt="" />
    <Box as="button" type="submit" ref={buttonRef} onClick={(event) => event.currentTarget.form} />
    <Flex as="a" href="/x" gap="$2" />
    <Text as="label" htmlFor="field" size="sm" />
    <Heading as="h2" size="h4" />
    <Grid as="ul" templateColumns="1fr 1fr" />
    <Button as="a" href="/x" size="sm" />
    <IconButton icon={<span />} ref={buttonRef} />
    <Chip ref={divRef} />
    <Alert status="info" ref={divRef}>text</Alert>
    <AvatarGroup ref={divRef}>{[]}</AvatarGroup>
    <Input size="md" />
    <Input as="textarea" rows={3} onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => event.target.value} />
    <FormLabel as="span" size="sm" />
    <FormHelperText as="span" color="error" />
    <StyledFlex tone="quiet" gap="$2" />
  </>
);

export const rejected = (
  <>
    {/* @ts-expect-error a div has no src */}
    <Box src="a.png" />
    {/* @ts-expect-error an anchor has no src */}
    <Box as="a" src="a.png" />
    {/* @ts-expect-error the ref follows `as` */}
    <Box as="img" ref={divRef} />
    {/* @ts-expect-error not a size of Text */}
    <Text size="huge" />
    {/* @ts-expect-error not a variant of Button */}
    <Button variant="loud" />
    {/* @ts-expect-error a span has no htmlFor */}
    <FormLabel as="span" htmlFor="field" />
    {/* @ts-expect-error not a size of Input */}
    <Input size="huge" />
    {/* @ts-expect-error a wrapper made with styled() keeps its own variant values */}
    <StyledFlex tone="loud" />
  </>
);

export type Checks = [
  Expect<Equal<React.ElementRef<typeof Box>, HTMLDivElement>>,
  Expect<Equal<React.ElementRef<typeof IconButton>, HTMLButtonElement>>,
  Expect<Equal<React.ElementRef<typeof Chip>, HTMLDivElement>>,
  Expect<Equal<ComponentProps<typeof Button>['leftIcon'], React.ReactElement | undefined>>
];

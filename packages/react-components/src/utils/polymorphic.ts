import React from 'react';
import type * as Stitches from '../stitches';

/**
 * The variants a styled component adds to its element.
 * They are read from the styled component, so a new variant is included without listing it anywhere.
 */
export type StyledOwnProps<Styled extends { [key: symbol | string]: any }> = Stitches.VariantProps<Styled>;

/** The props of a component rendered as `As`: the component's own props, then everything `As` accepts. */
export type PropsWithAs<As extends React.ElementType, OwnProps = object> = OwnProps &
  Omit<React.ComponentPropsWithRef<As>, keyof OwnProps | 'as'> & {
    as: As;
  };

type Rendered = React.ReactElement | null;

/** The element names, such as 'a' and 'img'. */
type ElementName = Extract<React.ElementType, string>;

/**
 * The props for an `as` that the element and component signatures of `ComponentWithAs` did not take.
 * An `as` only known as `React.ElementType` gets the default props. A known one gets its own props again, so
 * that the error TypeScript reports names the prop that does not fit that element.
 */
type RemainingProps<As extends React.ElementType, DefaultProps, OwnProps> = React.ElementType extends As
  ? DefaultProps & { as?: As }
  : PropsWithAs<As, OwnProps>;

/** The properties of a component type without its call signature, e.g. `displayName`. */
type StaticsOf<Component> = { [Key in keyof Component]: Component[Key] };

/**
 * The `css` prop, taken from the default props so that every signature below has the very same type for it.
 * With two separately built `css` types, TypeScript compares them by working out the variance of the Stitches
 * `CSS` type, which takes most of a minute in every project that renders the component.
 */
type CssOf<DefaultProps> = Pick<DefaultProps, Extract<keyof DefaultProps, 'css'>>;

/**
 * A component whose props follow its `as` prop, such as `<Box as="img" src="…" />`.
 *
 * The order of the signatures matters:
 * - The plain signature comes first, so a use without `as` is settled without looking at the generic ones,
 *   and so is the question `styled(Box)` asks: whether `Box` is a component.
 * - Elements and components have a signature each, because a handler such as `onClick` gets its event type
 *   only when `as` is narrowed to an element name.
 * - The last one takes an `as` that is only known as `React.ElementType`, such as a tag chosen at run time or
 *   props passed on from a parent. The other props are then checked against the default element. For a known
 *   `as` it checks the same props as the signatures above, so `<Box as="img" ref={divRef} />` is refused.
 *   It is also the signature that `ComponentProps<typeof Box>` and `styled(Box)` read.
 */
export type ComponentWithAs<DefaultProps, OwnProps = object> = {
  (props: DefaultProps & { as?: never }): Rendered;
  <As extends ElementName>(props: PropsWithAs<As, OwnProps & CssOf<DefaultProps>>): Rendered;
  <As extends React.JSXElementConstructor<any>>(
    props: PropsWithAs<As, OwnProps & CssOf<DefaultProps>>
  ): Rendered;
  <As extends React.ElementType>(
    props: RemainingProps<As, DefaultProps, OwnProps & CssOf<DefaultProps>>
  ): Rendered;
} & StaticsOf<React.ForwardRefExoticComponent<DefaultProps>>;

/**
 * `React.forwardRef` for a component that passes `as` on to its root element.
 * `OwnProps` are the props the component adds itself; they stay the same whatever `as` is.
 */
export const forwardRefWithAs = <Element, Props extends object, OwnProps extends object>(
  render: React.ForwardRefRenderFunction<Element, Props>
) => React.forwardRef(render) as unknown as ComponentWithAs<
  React.PropsWithoutRef<Props> & React.RefAttributes<Element>,
  OwnProps
>;

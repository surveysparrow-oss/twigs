import * as TabsPrimitive from '@radix-ui/react-tabs';
import { styled } from '../stitches.config';

const StyledTabs = styled(TabsPrimitive.Root, {
  display: 'flex',
  flexDirection: 'column',
  width: 'auto'
});

const StyledList = styled(TabsPrimitive.List, {
  flexShrink: 0,
  display: 'flex',
  gap: '$4'
});

const StyledTrigger = styled(TabsPrimitive.Trigger, {
  all: 'unset',
  cursor: 'pointer',
  fontFamily: 'inherit',
  paddingInlineStart: '$6',
  paddingInlineEnd: '$6',
  paddingTop: '$4',
  paddingBottom: '$4',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '$md',
  fontWeight: '$7',
  lineHeight: '$md',
  color: '$text.neutral.default',
  userSelect: 'none',
  borderBottom: '3px solid transparent',
  '&:hover': { color: '$text.neutral.strong' },
  '&[data-state="active"]': {
    color: '$text.brand.default',
    borderBottomColor: '$border.brand.strong'
  },
  '&:disabled': {
    color: '$text.neutral.muted',
    opacity: 0.4,
    cursor: 'not-allowed'
  },
  '&:focus-visible': {
    position: 'relative',
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.focus.default',
    outlineOffset: '2px'
  }
});

const StyledContent = styled(TabsPrimitive.Content, {
  flexGrow: 1,
  backgroundColor: '$bg.neutral.surface.default',
  outline: 'none',
  padding: '$8'
});

export const Tabs = StyledTabs;
export const TabsList = StyledList;
export const TabsTrigger = StyledTrigger;
export const TabsContent = StyledContent;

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
  position: 'relative',
  paddingInlineStart: '$6',
  paddingInlineEnd: '$6',
  paddingTop: '$4',
  paddingBottom: '$4',
  // Room for the 3px active line right under the tab
  marginBottom: '3px',
  borderRadius: '$lg',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '$md',
  fontWeight: '$7',
  lineHeight: '$md',
  color: '$text.neutral.default',
  userSelect: 'none',
  '&:hover': { color: '$text.neutral.strong' },
  '&[data-state="active"]': {
    color: '$text.brand.default',
    '&::after': {
      content: '',
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: '-3px',
      height: '3px',
      backgroundColor: '$border.brand.strong'
    }
  },
  '&:disabled': {
    color: '$text.neutral.muted',
    opacity: 0.4,
    cursor: 'not-allowed'
  },
  '&:focus-visible': {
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

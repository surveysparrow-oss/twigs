import { useRef } from 'react';

export const useSameContent = <Value, >(value: Value): Value => {
  const previous = useRef<{ value: Value; key?: string }>({ value });
  if (value === previous.current.value) return value;

  const key = JSON.stringify(value);
  previous.current.key ??= JSON.stringify(previous.current.value);
  if (key !== previous.current.key) previous.current = { value, key };
  return previous.current.value;
};

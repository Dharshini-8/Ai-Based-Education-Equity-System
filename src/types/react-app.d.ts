// This file contains declarations for modules that don't have TypeScript types

// Add React global namespace
declare namespace React {
  interface FormEvent<T = Element> extends SyntheticEvent<T> {
    // Add any properties you need from FormEvent
  }
  
  interface SyntheticEvent<T = Element> {
    bubbles: boolean;
    cancelable: boolean;
    currentTarget: EventTarget & T;
    defaultPrevented: boolean;
    eventPhase: number;
    isTrusted: boolean;
    nativeEvent: Event;
    preventDefault(): void;
    stopPropagation(): void;
    target: EventTarget & T;
    timeStamp: number;
    type: string;
  }
  
  interface EventTarget {}
} 
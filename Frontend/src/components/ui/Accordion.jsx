import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Accordion Component - Expandable accordion items
 */
export const Accordion = ({ children, type = 'single', collapsible = true, ...props }) => {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (value) => {
    const newOpen = new Set(openItems);
    if (newOpen.has(value)) {
      newOpen.delete(value);
    } else {
      if (type === 'single') {
        newOpen.clear();
      }
      newOpen.add(value);
    }
    setOpenItems(newOpen);
  };

  return (
    <div {...props}>
      {React.Children.map(children, (child) => {
        if (!child) return null;
        return React.cloneElement(child, {
          isOpen: openItems.has(child.props.value),
          onToggle: toggleItem,
        });
      })}
    </div>
  );
};

/**
 * AccordionItem Component
 */
export const AccordionItem = ({ value, children, isOpen, onToggle, ...props }) => {
  return (
    <div {...props}>
      {React.Children.map(children, (child) => {
        if (!child) return null;
        if (child.type === AccordionTrigger) {
          return React.cloneElement(child, {
            isOpen,
            onToggle: () => onToggle?.(value),
          });
        }
        if (child.type === AccordionContent) {
          return React.cloneElement(child, { isOpen });
        }
        return child;
      })}
    </div>
  );
};

/**
 * AccordionTrigger Component
 */
export const AccordionTrigger = ({ children, isOpen, onToggle, ...props }) => {
  return (
    <button
      onClick={onToggle}
      className="flex items-center justify-between w-full px-4 py-3 hover:bg-gray-50 font-medium text-left"
      {...props}
    >
      <span>{children}</span>
      <ChevronDown
        className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
      />
    </button>
  );
};

/**
 * AccordionContent Component
 */
export const AccordionContent = ({ children, isOpen, ...props }) => {
  return (
    <div
      className={`overflow-hidden transition-all ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      {...props}
    >
      <div className="px-4 py-3 bg-gray-50">{children}</div>
    </div>
  );
};

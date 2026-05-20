// components/ui/vertical-steps.tsx
'use client';

import { ReactNode, useRef, useEffect, useState } from 'react';
import clsx from 'clsx';
import { FaCheck } from 'react-icons/fa';

interface Step {
  title: string;
  description?: string;
  content?: ReactNode;
  status?: 'completed' | 'current' | 'pending';
}

interface VerticalStepsProps {
  steps: Step[];
  showLines?: boolean;
  showNumbers?: boolean;
  showIcons?: boolean;
}

export function VerticalSteps({
  steps,
  showLines = true,
  showNumbers = true,
  showIcons = false,
}: VerticalStepsProps) {
  const [heights, setHeights] = useState<number[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const newHeights = contentRefs.current.map((ref) => ref?.offsetHeight || 60);
    setHeights(newHeights);
  }, [steps]);

  return (
    <div className="w-full mt-2">
      {steps.map((step, index) => (
        <div key={index} className="relative flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm z-10 relative shrink-0',
                step.status === 'completed' && 'bg-primary-500 text-white',
                step.status === 'current' &&
                  'bg-primary-500/50 text-white border border-primary-500',
                (!step.status || step.status === 'pending') && 'bg-neutral-700 text-neutral-400',
              )}
            >
              {showIcons && step.status === 'completed' ? (
                <FaCheck className="w-4 h-4" />
              ) : showNumbers ? (
                index + 1
              ) : (
                <div className="w-2 h-2 rounded-full bg-neutral-500" />
              )}
            </div>

            {showLines && index < steps.length - 1 && (
              <div
                className="w-0.5 bg-neutral-600 mt-2"
                style={{ height: heights[index] || 60 }}
              />
            )}
          </div>

          <div
            ref={(el) => {
              contentRefs.current[index] = el;
            }}
            className="flex-1 pb-8"
          >
            <h3
              className={clsx(
                'text-base font-medium',
                step.status === 'completed' && 'text-primary-400',
                step.status === 'current' && 'text-white',
                (!step.status || step.status === 'pending') && 'text-neutral-500',
              )}
            >
              {step.title}
            </h3>

            {step.description && (
              <p className="text-sm text-neutral-400 mt-1">{step.description}</p>
            )}

            {step.content && <div className="mt-3">{step.content}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
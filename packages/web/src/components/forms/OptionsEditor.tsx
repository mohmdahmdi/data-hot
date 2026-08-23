'use client';

import { useState } from 'react';
import { FaPlus, FaTimes } from 'react-icons/fa';

const OptionsEditor = ({
  options,
  onChange,
}: {
  options: string[];
  onChange: (options: string[]) => void;
}) => {
  const [input, setInput] = useState('');

  const addOption = () => {
    const value = input.trim();
    if (!value || options.includes(value)) return;
    onChange([...options, value]);
    setInput('');
  };

  const removeOption = (value: string) => {
    onChange(options.filter((o) => o !== value));
  };

  return (
    <div>
      <div className="flex gap-2">
        <input
          className="flex-1 border border-gray-300 px-2 py-1.5 text-xs text-gray-900 outline-none focus:border-black"
          placeholder="Add an option and press Enter"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addOption();
            }
          }}
        />
        <button
          type="button"
          onClick={addOption}
          className="flex items-center justify-center bg-black px-3 text-white hover:bg-neutral-800"
        >
          <FaPlus size={10} />
        </button>
      </div>

      {options.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {options.map((option) => (
            <span
              key={option}
              className="flex items-center gap-1.5 border border-gray-300 px-2 py-1 text-[11px] font-jetbrains text-gray-600"
            >
              {option}
              <button
                type="button"
                onClick={() => removeOption(option)}
                className="text-gray-400 hover:text-black"
              >
                <FaTimes size={9} />
              </button>
            </span>
          ))}
        </div>
      )}

      {options.length < 2 && (
        <p className="mt-1.5 text-[11px] text-gray-400">Add at least 2 options.</p>
      )}
    </div>
  );
};

export default OptionsEditor;

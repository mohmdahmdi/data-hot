'use client';

import { useState } from 'react';
import { FaPlus, FaTimes } from 'react-icons/fa';

interface Props {
  tags: string[];
  onChange: (tags: string[]) => void;
}

const TagsInput = ({ tags, onChange }: Props) => {
  const [input, setInput] = useState('');

  const addTag = () => {
    const value = input.trim();

    if (!value) return;
    if (tags.includes(value)) return;

    onChange([...tags, value]);
    setInput('');
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  return (
    <section className="border border-gray-300 bg-white p-6">
      <h2 className="mb-5 text-lg font-semibold text-gray-900">Tags</h2>

      <div className="flex gap-2">
        <input
          className="flex-1 border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-black"
          placeholder="Finance"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTag()}
        />

        <button onClick={addTag} className="bg-black px-4 text-white hover:bg-neutral-800">
          <FaPlus />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <div
            key={tag}
            className="flex items-center gap-2 border border-gray-300 px-3 py-1 text-sm font-jetbrains! text-gray-600"
          >
            #{tag}
            <button onClick={() => removeTag(tag)} className="text-gray-400 hover:text-black">
              <FaTimes size={10} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TagsInput;

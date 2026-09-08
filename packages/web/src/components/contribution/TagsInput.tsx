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
    <section className="border border-border bg-surface p-6">
      <h2 className="mb-5 text-lg font-semibold text-foreground">Tags</h2>

      <div className="flex gap-2">
        <input
          className="flex-1 border border-border px-3 py-2 text-sm text-foreground outline-none focus:border-foreground"
          placeholder="Finance"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTag()}
        />

        <button onClick={addTag} className="bg-foreground px-4 text-background hover:opacity-80">
          <FaPlus />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <div
            key={tag}
            className="flex items-center gap-2 border border-border px-3 py-1 text-sm font-jetbrains! text-foreground-muted"
          >
            #{tag}
            <button onClick={() => removeTag(tag)} className="text-foreground-muted hover:text-foreground">
              <FaTimes size={10} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TagsInput;

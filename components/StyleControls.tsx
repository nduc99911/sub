import React from 'react';
import { SubtitleStyle, AspectRatio } from '../types';
import { Type, Palette, Layout, BoxSelect } from 'lucide-react';

interface StyleControlsProps {
  style: SubtitleStyle;
  onChange: (updates: Partial<SubtitleStyle>) => void;
  aspectRatio: AspectRatio;
  onAspectRatioChange: (ratio: AspectRatio) => void;
}

const StyleControls: React.FC<StyleControlsProps> = ({
  style,
  onChange,
  aspectRatio,
  onAspectRatioChange,
}) => {
  return (
    <div className="p-4 space-y-6 bg-[#18181b] text-sm text-zinc-300">
      
      {/* Format / Aspect Ratio */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
          <Layout size={12} /> Format
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {['16:9', '9:16', '1:1', '4:5'].map((ratio) => (
            <button
              key={ratio}
              onClick={() => onAspectRatioChange(ratio as AspectRatio)}
              className={`px-3 py-2 rounded-md border text-center transition-all ${
                aspectRatio === ratio
                  ? 'bg-blue-600/10 border-blue-600 text-blue-400'
                  : 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      {/* Typography */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
          <Type size={12} /> Typography
        </h3>
        
        <div className="grid grid-cols-1 gap-2">
           <label className="text-xs">Font Family</label>
           <select 
             className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 focus:ring-1 focus:ring-blue-500 outline-none"
             value={style.fontFamily}
             onChange={(e) => onChange({ fontFamily: e.target.value })}
           >
             <option value="Inter, sans-serif">Inter</option>
             <option value="Arial, sans-serif">Arial</option>
             <option value="'Courier New', monospace">Courier</option>
             <option value="Georgia, serif">Georgia</option>
             <option value="'Impact', sans-serif">Impact</option>
           </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs block mb-1">Size (px)</label>
            <input
              type="number"
              value={style.fontSize}
              onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded p-2"
            />
          </div>
          <div>
            <label className="text-xs block mb-1">Position (%)</label>
            <input
              type="number"
              value={style.position}
              onChange={(e) => onChange({ position: Number(e.target.value) })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded p-2"
            />
          </div>
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
          <Palette size={12} /> Colors & Effects
        </h3>
        
        <div className="flex items-center justify-between">
          <label className="text-xs">Text Color</label>
          <input
            type="color"
            value={style.color}
            onChange={(e) => onChange({ color: e.target.value })}
            className="w-8 h-8 rounded cursor-pointer bg-transparent border-none"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="text-xs">Background</label>
          <div className="flex items-center gap-2">
            <input
                type="color"
                value={style.backgroundColor === 'transparent' ? '#000000' : style.backgroundColor}
                onChange={(e) => onChange({ backgroundColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer bg-transparent border-none"
            />
            <button 
                onClick={() => onChange({ backgroundColor: 'transparent' })}
                className="text-xs underline text-zinc-500 hover:text-zinc-300"
            >
                Clear
            </button>
          </div>
        </div>

        <div>
            <label className="text-xs block mb-1">Shadow</label>
            <select 
             className="w-full bg-zinc-800 border border-zinc-700 rounded p-2 outline-none"
             value={style.textShadow}
             onChange={(e) => onChange({ textShadow: e.target.value })}
           >
             <option value="none">None</option>
             <option value="2px 2px 4px rgba(0,0,0,0.8)">Drop Shadow</option>
             <option value="-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000">Outline (Stroke)</option>
             <option value="0 0 5px rgba(0,0,0,1)">Glow</option>
           </select>
        </div>
      </div>
    </div>
  );
};

export default StyleControls;

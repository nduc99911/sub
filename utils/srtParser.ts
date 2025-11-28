import { SubtitleCue } from '../types';

// Helper to convert SRT time string (00:00:00,000) to seconds
export const parseSRTTime = (timeString: string): number => {
  if (!timeString) return 0;
  const parts = timeString.split(':');
  const secondsParts = parts[2].split(',');
  
  const hours = parseInt(parts[0], 10);
  const minutes = parseInt(parts[1], 10);
  const seconds = parseInt(secondsParts[0], 10);
  const milliseconds = parseInt(secondsParts[1], 10);

  return hours * 3600 + minutes * 60 + seconds + milliseconds / 1000;
};

// Helper to convert seconds to SRT time string
export const formatSRTTime = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const milliseconds = Math.round((totalSeconds % 1) * 1000);

  const pad = (num: number, size: number) => num.toString().padStart(size, '0');

  return `${pad(hours, 2)}:${pad(minutes, 2)}:${pad(seconds, 2)},${pad(milliseconds, 3)}`;
};

export const parseSRT = (srtContent: string): SubtitleCue[] => {
  const cues: SubtitleCue[] = [];
  const blocks = srtContent.trim().split(/\n\s*\n/);

  blocks.forEach((block) => {
    const lines = block.split('\n');
    if (lines.length >= 3) {
      // Index might be line[0] (we ignore it and generate our own IDs)
      // Timing is usually line[1]
      // Text is line[2] onwards
      
      // Sometimes the index is missing or lines are malformed, simple heuristic:
      let timeLineIndex = 1;
      if (lines[0].includes('-->')) {
          timeLineIndex = 0;
      }
      
      const timeLine = lines[timeLineIndex];
      const [startStr, endStr] = timeLine.split(' --> ');
      
      if (startStr && endStr) {
        const textLines = lines.slice(timeLineIndex + 1);
        cues.push({
          id: Math.random().toString(36).substr(2, 9),
          startTime: parseSRTTime(startStr.trim()),
          endTime: parseSRTTime(endStr.trim()),
          text: textLines.join('\n').trim(),
        });
      }
    }
  });

  return cues;
};

export const generateSRT = (cues: SubtitleCue[]): string => {
  return cues
    .map((cue, index) => {
      return `${index + 1}\n${formatSRTTime(cue.startTime)} --> ${formatSRTTime(cue.endTime)}\n${cue.text}\n`;
    })
    .join('\n');
};

export const downloadFile = (filename: string, content: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

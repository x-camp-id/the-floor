import { describe, expect, it } from 'vitest';
import { isAudioExample, resolveCategory, categoryTypeLabel } from '../app/categories/registry';

describe('Film Disney', () => {
  it('preserves film answers, alternatives, artists and audio metadata', () => {
    const category = resolveCategory('Film Disney');
    expect(categoryTypeLabel('Film Disney')).toBe('Audio');
    expect(category?.examples).toHaveLength(50);
    const moana = category?.examples[0];
    expect(moana?.name).toBe('Moana');
    expect(moana?.alternatives).toEqual(['Vaiana']);
    expect(moana && isAudioExample(moana) && moana.artist).toBe("Auli'i Cravalho");
    for (const entry of category?.examples ?? []) {
      expect(isAudioExample(entry)).toBe(true);
      if (!isAudioExample(entry)) continue;
      expect(entry.name.trim()).not.toBe('');
      expect(entry.artist.trim()).not.toBe('');
      expect(entry.audio.itunesId).toBeGreaterThan(0);
      expect(entry.audio.previewUrl).toMatch(/^https:\/\//);
      expect(entry.audio.artworkUrl).toMatch(/^https:\/\//);
    }
  });
});

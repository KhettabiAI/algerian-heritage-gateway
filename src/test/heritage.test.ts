import { describe, it, expect, beforeEach } from 'vitest';
import {
  archiveItems,
  heritageCategories,
  historicalPeriods,
  algerianWilayas,
  type HeritageCategory,
} from '@/data/mockData';

describe('Axe Bibliothéconomie: Organization & Documentary Standards', () => {
  it('should have exactly the 6 simple categories required by the recommendations', () => {
    const expectedCategories: HeritageCategory[] = [
      'Patrimoine architectural',
      'Patrimoine archéologique',
      'Patrimoine historique',
      'Patrimoine naturel',
      'Patrimoine immatériel',
      'Artisanat et savoir-faire',
    ];

    expect(heritageCategories).toEqual(expectedCategories);
    expect(heritageCategories.length).toBe(6);
  });

  it('every item must belong to one of the 6 official heritage categories', () => {
    archiveItems.forEach(item => {
      expect(heritageCategories).toContain(item.category);
      expect(heritageCategories).toContain(item.heritageType);
    });
  });

  it('every heritage item must have a complete documentary fiche', () => {
    archiveItems.forEach(item => {
      // 1. Nom du patrimoine
      expect(item.title).toBeTruthy();
      expect(typeof item.title).toBe('string');

      // 2. Type de patrimoine
      expect(item.category).toBeTruthy();

      // 3. Wilaya / commune
      expect(item.wilaya).toBeTruthy();
      expect(item.commune).toBeTruthy();

      // 4. Localisation
      expect(item.location).toBeTruthy();

      // 5. Période historique
      expect(item.historicalPeriod).toBeTruthy();
      expect(item.historicalPeriodId).toBeTruthy();

      // 6. Description
      expect(item.description).toBeTruthy();
      expect(item.description.length).toBeGreaterThan(20);

      // 7. Mots-clés
      expect(Array.isArray(item.keywords)).toBe(true);
      expect(item.keywords.length).toBeGreaterThan(0);

      // 8. Photos
      expect(item.thumbnailUrl).toBeTruthy();
      expect(Array.isArray(item.photos)).toBe(true);

      // 9. Sources / références
      expect(Array.isArray(item.sources)).toBe(true);
      expect(item.sources.length).toBeGreaterThan(0);
      item.sources.forEach(src => {
        expect(src.title).toBeTruthy();
        expect(src.publisherOrInstitution).toBeTruthy();
      });
    });
  });

  it('verifies Fort de Santa Cruz fiche specifically conforms to the user recommendations', () => {
    const santaCruz = archiveItems.find(i => i.id === 'fort-santa-cruz');
    expect(santaCruz).toBeDefined();

    if (santaCruz) {
      expect(santaCruz.category).toBe('Patrimoine architectural');
      expect(santaCruz.wilaya).toBe('وهران');
      expect(santaCruz.commune).toContain('سيدي الهواري');
      expect(santaCruz.historicalPeriodId).toBe('spanish');

      // Verify keywords requested in example: Oran, architecture militaire, époque espagnole, fortification
      expect(santaCruz.keywords).toContain('وهران');
      expect(santaCruz.keywords).toContain('عمارة عسكرية');
      expect(santaCruz.keywords).toContain('العهد الإسباني');
      expect(santaCruz.keywords).toContain('تحصينات');
      expect(santaCruz.keywords).toContain('تراث معماري');

      // Verify sources requested in example
      const sourceTitles = santaCruz.sources.map(s => s.title);
      expect(sourceTitles.some(t => t.includes('Le patrimoine architectural d\'Oran'))).toBe(true);
      expect(santaCruz.sources.some(s => s.publisherOrInstitution.includes('وزارة الثقافة والفنون'))).toBe(true);
    }
  });

  it('supports filtering by Wilaya and Heritage Type (Ex: Wilaya: Oran, Type: Patrimoine architectural)', () => {
    const oranArchitectural = archiveItems.filter(
      item => item.wilaya === 'وهران' && item.category === 'Patrimoine architectural'
    );

    expect(oranArchitectural.length).toBeGreaterThan(0);
    expect(oranArchitectural.some(item => item.id === 'fort-santa-cruz')).toBe(true);
  });

  it('contains historical periods options covering Algerian history', () => {
    const periodIds = historicalPeriods.map(p => p.id);
    expect(periodIds).toContain('prehistory');
    expect(periodIds).toContain('antiquity');
    expect(periodIds).toContain('medieval_islamic');
    expect(periodIds).toContain('spanish');
    expect(periodIds).toContain('ottoman');
    expect(periodIds).toContain('modern_contemporary');
  });
});

describe('Axe Startup & Features', () => {
  it('covers authentic heritage benchmarks across Algerian wilayas', () => {
    const wilayas = new Set(archiveItems.map(i => i.wilaya));
    expect(wilayas.has('وهران')).toBe(true);
    expect(wilayas.has('باتنة')).toBe(true);
    expect(wilayas.has('الجزائر العاصمة')).toBe(true);
    expect(wilayas.has('جانت')).toBe(true);
    expect(wilayas.has('قسنطينة')).toBe(true);
    expect(wilayas.has('تلمسان')).toBe(true);
    expect(wilayas.has('تيزي وزو')).toBe(true);
    expect(wilayas.has('غرداية')).toBe(true);
    expect(wilayas.has('تيبازة')).toBe(true);
  });
});

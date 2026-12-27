import { weights } from '../../constants';
import ScaleModel from '../ScaleModel';

describe('ScaleModel weight assignment', () => {
  test('places #3366ff at weight 500 using D65 lightness', () => {
    const { swatches } = new ScaleModel(0, 'primary', ['#3366ff']);
    const anchor = swatches.find((swatch) => swatch.isAnchor);

    // D50 (47.40) and D65 (48.79) fall on opposite sides of the 47.5 boundary.
    expect(anchor.lab_d65_l).toBeCloseTo(48.79, 2);
    expect(anchor.weight).toBe('500');
  });

  test('generates each weight once in order for pure blue', () => {
    const { swatches } = new ScaleModel(0, 'primary', ['#0000ff']);

    expect(swatches.map((swatch) => swatch.weight)).toEqual(weights);
  });

  test('preserves both keys when only their D50 weights collide', () => {
    const { swatches } = new ScaleModel(0, 'primary', ['#3366ff', '#007c00']);

    expect(swatches[weights.indexOf('500')]).toMatchObject({ hex: '#3366ff', isAnchor: true });
    expect(swatches[weights.indexOf('550')]).toMatchObject({ hex: '#007c00', isKey: true });
  });
});

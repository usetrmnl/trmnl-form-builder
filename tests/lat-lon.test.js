import { describe, it, expect, beforeEach } from 'vitest';
import '../trmnl-form-builder.js';

describe('lat_lon field type', () => {
  let element;

  beforeEach(() => {
    element = document.createElement('trmnl-form-builder');
    document.body.appendChild(element);
    element.fields = [];
  });

  it('is offered in the field list', () => {
    expect(element.shadowRoot.getElementById('fieldTypesList').textContent).toContain('Location');
  });

  it('offers default, placeholder and optional settings', () => {
    element.addField('lat_lon');
    const settings = [...element.shadowRoot.querySelectorAll('#configContent [data-prop]')].map(input => input.dataset.prop);

    expect(settings).toEqual(expect.arrayContaining(['default', 'placeholder', 'optional']));
  });

  it('keeps a coordinate pair as one value through export and import', () => {
    element.addField('lat_lon');
    element.fields[0].default = '33.7490,-84.3880';
    const [imported] = element.parseYaml(element.generateYaml());

    expect(imported).toMatchObject({ field_type: 'lat_lon', default: '33.7490,-84.3880' });
  });
});

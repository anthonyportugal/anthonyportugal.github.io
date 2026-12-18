import { test } from 'node:test';
import assert from 'node:assert/strict';
import { caseStudyUrl, projectSlug } from '../src/lib/slugs.ts';

test('strips locale prefix and extension from a localized entry id', () => {
  assert.equal(projectSlug('en/01-design-system-governance'), '01-design-system-governance');
  assert.equal(projectSlug('es/02-multiplatform-flutter.md'), '02-multiplatform-flutter');
});

test('builds localized case study URLs without prefixing default locale', () => {
  assert.equal(
    caseStudyUrl('en', 'en/01-design-system-governance'),
    '/work/01-design-system-governance/'
  );
  assert.equal(
    caseStudyUrl('es', 'es/01-design-system-governance'),
    '/es/work/01-design-system-governance/'
  );
});

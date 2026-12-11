import { module, test } from 'qunit';
import { visit, currentURL } from '@ember/test-helpers';
import { setupApplicationTest } from 'ember-qunit';
import { setBreakpoint } from '#src/test-support/set-breakpoint.js';

module('Acceptance | set breakpoint', function (hooks) {
  setupApplicationTest(hooks);

  test('visiting /', async function (assert) {
    await setBreakpoint('small');
    await visit('/');

    assert.strictEqual(currentURL(), '/');
    assert.dom('[data-test-small]').hasText('True');
    assert.dom('[data-test-matches]').hasText('small');
  });
});

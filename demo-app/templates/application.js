import { precompileTemplate } from '@ember/template-compilation';
import MediaExamples from '../components/media-examples.gjs';

// Ember 4.12 expects a template factory for route templates.
export default precompileTemplate('<MediaExamples />', {
  strictMode: true,
  scope: () => ({ MediaExamples }),
});

import type { ModelVersion } from '../types';

export const tao10: ModelVersion = {
  id: 'tao-1.0',
  label: 'TAO-1.0',
  status: 'planned',
  path: 'models/tao-1.0/',
  meta: {
    title: 'TAO-1.0 | An Embodied Foundation Model',
    description: 'TAO-1.0 project homepage. Details will be released soon.',
  },
  name: 'TAO-1.0',
  title: 'Coming soon',
  tagline: 'Details will be released soon',
  expansion: '',
  description: 'TAO-1.0 project homepage. Details will be released soon.',
  introParts: [],
  hero: { src: '', poster: '' },
  floorPlan: 'media/household-floor-plan.png',
  rooms: [],
  model: {
    caption: 'Model Architecture',
    file: 'media/tao-1.0/model-architecture.jpg',
    width: 1,
    height: 1,
    alt: 'TAO-1.0 model architecture',
    features: [],
  },
  training: {
    caption: 'Training Pipeline',
    file: 'media/tao-1.0/training-framework.jpg',
    width: 1,
    height: 1,
    alt: 'TAO-1.0 training framework',
    features: [],
    data: {
      distributionTitle: 'Data source distribution',
      distribution: [],
      embodiments: [],
    },
  },
  papers: [],
  resources: [],
};

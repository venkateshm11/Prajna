import type { SubjectContentBundle } from '../../types/content';
import { histIndusValley } from './hist-indus-valley';
import { histVedicMahajanapadas } from './hist-vedic-mahajanapadas';
import { histMauryanGupta } from './hist-mauryan-gupta';
import { histMedievalSultanateMughal } from './hist-medieval-sultanate-mughal';
import { histBhaktiSufiArtCulture } from './hist-bhakti-sufi-art-culture';
import { histRevolt1857Nationalism } from './hist-revolt-1857-nationalism';
import { histNationalMovement18851918 } from './hist-national-movement-1885-1918';
import { histGandhianEraIndependence } from './hist-gandhian-era-independence';
import { histPostIndependenceWorld } from './hist-post-independence-world';

const historyBundle: SubjectContentBundle = {
  subjectId: 'history',
  topics: {
    'hist-indus-valley': histIndusValley,
    'hist-vedic-mahajanapadas': histVedicMahajanapadas,
    'hist-mauryan-gupta': histMauryanGupta,
    'hist-medieval-sultanate-mughal': histMedievalSultanateMughal,
    'hist-bhakti-sufi-art-culture': histBhaktiSufiArtCulture,
    'hist-revolt-1857-nationalism': histRevolt1857Nationalism,
    'hist-national-movement-1885-1918': histNationalMovement18851918,
    'hist-gandhian-era-independence': histGandhianEraIndependence,
    'hist-post-independence-world': histPostIndependenceWorld,
  },
};

export default historyBundle;

import type { SubjectContentBundle } from '../../types/content';
import plateTectonicsEarthquakes from './geo-plate-tectonics-earthquakes';
import indianMonsoon from './geo-indian-monsoon';
import oceanography from './geo-oceanography';
import indianPhysiographyDrainage from './geo-indian-physiography-drainage';
import indianSoilsVegetationAgri from './geo-indian-soils-vegetation-agri';
import resourcesIndustries from './geo-resources-industries';
import humanPopulation from './geo-human-population';
import worldRegional from './geo-world-regional';

const geographyBundle: SubjectContentBundle = {
  subjectId: 'geography',
  topics: {
    [plateTectonicsEarthquakes.id]: plateTectonicsEarthquakes,
    [indianMonsoon.id]: indianMonsoon,
    [oceanography.id]: oceanography,
    [indianPhysiographyDrainage.id]: indianPhysiographyDrainage,
    [indianSoilsVegetationAgri.id]: indianSoilsVegetationAgri,
    [resourcesIndustries.id]: resourcesIndustries,
    [humanPopulation.id]: humanPopulation,
    [worldRegional.id]: worldRegional,
  },
};

export default geographyBundle;

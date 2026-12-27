import { useMemo } from 'react';
import SkillsManagerView from '../components/SkillsManagerView';
import { studentService } from '../services/studentService';
import { DEFAULT_NON_TECHNICAL_SKILLS, NON_TECHNICAL_CATEGORIES } from '../utils/constants';

const NonTechnicalSkillsPage = () => {
  const api = useMemo(
    () => ({
      list: studentService.getNonTechnicalSkills,
      add: studentService.addNonTechnicalSkill,
      update: studentService.updateNonTechnicalSkill,
      remove: studentService.deleteNonTechnicalSkill,
    }),
    []
  );

  return (
    <SkillsManagerView
      type="non-technical"
      fieldKey="nonTechnicalSkills"
      title="Non-Technical Skills"
      subtitle="Showcase essential soft skills including communication, leadership, teamwork, and problem solving."
      suggestions={DEFAULT_NON_TECHNICAL_SKILLS}
      categories={NON_TECHNICAL_CATEGORIES}
      api={api}
    />
  );
};

export default NonTechnicalSkillsPage;

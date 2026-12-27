import { useMemo } from 'react';
import SkillsManagerView from '../components/SkillsManagerView';
import { studentService } from '../services/studentService';
import { DEFAULT_TECHNICAL_SKILLS, TECHNICAL_CATEGORIES } from '../utils/constants';

const TechnicalSkillsPage = () => {
  const api = useMemo(
    () => ({
      list: studentService.getTechnicalSkills,
      add: studentService.addTechnicalSkill,
      update: studentService.updateTechnicalSkill,
      remove: studentService.deleteTechnicalSkill,
    }),
    []
  );

  return (
    <SkillsManagerView
      type="technical"
      fieldKey="technicalSkills"
      title="Technical Skills"
      subtitle="Add, organize, and track your programming languages, frameworks, databases, and core CS skills."
      suggestions={DEFAULT_TECHNICAL_SKILLS}
      categories={TECHNICAL_CATEGORIES}
      api={api}
    />
  );
};

export default TechnicalSkillsPage;

export type ProjectCat = 'web' | 'mobile' | 'tools';

export type Project = {
  title: string;
  cat: ProjectCat;
  kpi: string;
  desc: string;
  tags: string[];
};

export const PROJECTS: Project[] = [
  { title:'HealthyGuard Dashboard', cat:'web', kpi:'Charts + Theme', desc:'Dashboard sa grafikonima i temom.', tags:['Angular','Charts','UX'] },
  { title:'AcademiaX', cat:'mobile', kpi:'Firebase', desc:'Android aplikacija sa rolama i Firestore.', tags:['Android','Firebase','UI'] },
  { title:'Onora Tool', cat:'tools', kpi:'.NET + SQL', desc:'Interni alat za automatizacije.', tags:['.NET','SQL','API'] },
  { title:'UI Kit', cat:'web', kpi:'Reusable', desc:'Komponente i design sistem.', tags:['Design','Components','SCSS'] },
];

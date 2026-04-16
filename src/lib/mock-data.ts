export type Skill = {
  id: number;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  progress: number;
};

export const skills: Skill[] = [
  { id: 1, title: "English", level: "Intermediate", progress: 68 },
  { id: 2, title: "React", level: "Beginner", progress: 42 },
  { id: 3, title: "UI Design", level: "Beginner", progress: 27 },
];

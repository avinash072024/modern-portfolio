export interface Category {
  _id: string
  name: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  __v: number
}

export interface ProjectDescriptionAndTools {
    [key: string]: string;
}

export interface Project {
    _id: string;
    title: string;
    category: Category;
    completedYear: string;
    desc: ProjectDescriptionAndTools[];
    image: string;
    tools: ProjectDescriptionAndTools[];
    link: string,
    showLink: boolean;
    showOnResume: boolean
    clientName?: string;
    teamSize?: number;
}
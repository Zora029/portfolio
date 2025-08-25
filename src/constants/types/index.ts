export type ILink = {
  url: string;
  title: string;
};

export interface IJobs {
  title: string;
  company: string;
  location: string;
  date: string;
  url: string;
  tasks: string[];
}

export interface IProject {
  title: string;
  tech: string[];
  github?: string;
  external?: string;
  description: string[];
}

export interface IFeatured extends IProject {
  cover: string;
  cta?: string;
}

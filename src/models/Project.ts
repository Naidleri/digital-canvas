export interface Project {
    id: string;
    purpose: string[];
    name: string;
    detailTitle?: string;
    description: string;
    techStack: string[];
    linkLabel?: string;
    overview?: string;
    role?: string;
    projectYear?: number;
    whatIDo?: string[];
    gallery?: string[];
    link?: string;
    color: string;
    image?: string;
    createdAt: Date;
    updatedAt: Date;
}
export type TimelinePosition = {
    title: string;
    year: string;
    description: string;
    skills: string[];
};

export type TimelineEntry = {
    company: string;
    positions: TimelinePosition[];
};

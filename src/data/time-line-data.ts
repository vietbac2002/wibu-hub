import TimeLine from "@/types/Timeline";

const timelineData: TimeLine[] = [
    {
        id: 1,
        date: "2024-01-15",
        title: "Project Kickoff",
        description: "Initial planning and team setup for the new product launch.",
        location: "San Francisco, CA",
        category: "Planning",
        status: "completed",
        details: "Assembled cross-functional team and defined project scope with stakeholders."
    },
    {
        id: 2,
        date: "2024-02-28",
        title: "Design Phase Complete",
        description: "Finalized UI/UX designs and user experience flows.",
        location: "Remote",
        category: "Design",
        status: "completed",
        details: "Created comprehensive design system and interactive prototypes."
    },
    {
        id: 3,
        date: "2024-04-10",
        title: "Development Milestone",
        description: "Core features implementation and testing phase begins.",
        location: "New York, NY",
        category: "Development",
        status: "in-progress",
        details: "Backend infrastructure complete, frontend development 60% done."
    },
    {
        id: 4,
        date: "2024-05-20",
        title: "Beta Testing Launch",
        description: "Private beta release to selected users for feedback.",
        location: "Remote",
        category: "Testing",
        status: "upcoming",
        details: "Preparing for limited release to 100 beta testers across different demographics."
    },
    {
        id: 5,
        date: "2024-06-30",
        title: "Public Launch",
        description: "Official product release and marketing campaign launch.",
        location: "Los Angeles, CA",
        category: "Launch",
        status: "upcoming",
        details: "Full marketing campaign with press releases and social media activation."
    }
];
export default timelineData;
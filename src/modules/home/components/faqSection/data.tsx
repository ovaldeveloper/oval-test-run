import React from "react"

export const data = [
    {
        id: 1,
        question: "What do I need to join the program?",
        answer: `Nothing special. Just have an open heart, inimum 
        commitment of at least 1hr/day, a laptop, access to Internet and power supply`
    },
    {
        id: 2,
        question: "I am an undergraduate. Can I apply?",
        answer: `Yes. The training is open to both undergraduates and graduates from any field of study.`
    },
    {
        id: 3,
        question: "What is the program duration?",
        answer: <>
        The program will run for 4 weeks. See the schedule below:<br/>
        <ul className="mt-2 list-inside list-disc space-y-2">
            <li><strong>Week 1:</strong> Welcome & Introduction to the learning paths</li>
            <li><strong>Weeks 2 & 3:</strong> Getting started with selected path and introduction to mini-project</li>
            <li><strong>Week 4:</strong> Project presentation, career guide is shared & closing event</li>
        </ul>
        </>,
    },
    {
        id: 4,
        question: "Can I select more than one learning path?",
        answer: `No. We encourage you to stick to one path so you can fully grasp the primary skills and knowledge required to get you started`
    },
    {
        id: 5,
        question: "Can I join this cohort if I participated in the last cohort?",
        answer: `Yes, you can. “Repetition is the mother of Skill” - Tony Robbins`
    },
    {
        id: 6,
        question: "Is the training physical?",
        answer: `No. The training is 100% virtual. Via Google Meet/Youtube 
        for Meeting rooms and Slack as the Online Classroom.`
    },
    {
        id: 7,
        question: "How much does the program cost?",
        answer: `It is a One Month FREE Program! However, you are 
        required to pay a commitment fee of ₦10,000. There are no extra costs or hidden fees required for the programme`
    },
]
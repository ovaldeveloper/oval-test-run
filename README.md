# Career Launchpad V1.0 Frontend

Welcome to Career Launchpad version 1.0 frontend development documentation. 
This documentation captures the following:


## Content

- Installation
- Cohort Start Date Modification
- Weekly courses video content using loom embed
- Deployment
- Miscelleneous


## Installation

This will guide on how to install and setup this project on your local machine.
This project is built using [NextJS](https://www.nextjs.org).

- Clone the repo 
- Go to terminal and enter `npm install` to install dependencies
- Run `npm run dev` to launch app on your browser locally
- Voila! That is all you need to do


## Cohort Start Date Modification
This section helps make modification on constant values easily in the codebase most 
especially the **Cohort Start Date**.

| Constants | Accessing in Folder | Variable | Value |
| ----------- | ----------- | ----------- | ----------- |
| Cohort Start Date | `src/common/utils/contants` | `COHORT_STARTING_DATE` | `MM/DD/YYYY` e.g 07/17/2022 |
| Onboarding Start Date | `src/common/utils/contants` | `ONBOARDING_START_DATE` | `MM/DD/YYYY` e.g 07/17/2022 |
| Onboarding Start Time | `src/common/utils/contants` | `ONBOARDING_START_TIME` | `h:mm A` e.g 5:00 PM |
| Slack Link | `src/common/utils/contants` | `SLACK_LINK` | `string` e.g https://slack.com |
| Townhall meeting Link | `src/common/utils/contants` | `TOWNHALL_MEETING_LINK` | `string` e.g https://meet.google.com |
| ----------- | ----------- | ----------- | ----------- |
| Events Per Week Links | `src/common/utils/eventsPerWeek` | `Array` | `date, time, meetingLink, title, description` |
| ----------- | ----------- | ----------- | ----------- |
| Learning Paths Per Cohort List | `src/common/utils/learningPathData` | `Array` | `name` |

Other constants such as `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_PAYPAL_CLIENT_ID` and `NEXT_PUBLIC_PAYSTACK_API_KEY` are in `env.local` file. 
*(Do not modify without notifying the software developers)*.

To update **ENVIRONMENTAL VARIABLES ON PRODUCTION**, go to [vercel.com](https://vercel.com), select the project and click on `settings`, then select `Environmental Variables` to add or edit.

## Weekly courses video content using loom embed
This project course videos is played and controlled using [loom embed SDK](https://www.loom.com/sdk).

Videos are all uploaded on [loom platform](https://www.loom.com) and once uploaded, click on share and copy the link. Link looks like this -> `https://www.loom.com/share/4c4a3c9ed507468b939596af58d12476`

**Week 1**: The carries all introductory videos acros different career paths.
**Week 2 - 3**: The carries all videos according to a particular career path.
**Week 4**: This is the project week and project will be shared to student on `slack channel` and after completion, they generate
**Certificate**

Weekly Classroom content is managed in `src/common/utils/weeks/*`.
For **week 1**, go to `src/common/utils/weeks/week1` and update each day video content from `day1` to `day5`.

Content for each video includes:
- Minute: Video Length
- Title - Video Title (also known as course title)
- Description - Video Description (also known as course description)
- Thumbnail - Image to display on Classroom video list for each day. The image can be imported `locally from /images/png/classroom/*` or `online`
- Video - Loom share video link `(https://www.loom.com/share/4c4a3c9ed507468b939596af58d12476)` where `4c4a3c9ed507468b939596af58d12476` is the video id from loom.

For **week 2 - 3**, go to `src/common/utils/weeks/week2` or `src/common/utils/weeks/week3` and update each day video content from `day1` to `day5` including the `career path name` attached to the video.
**NOTE: ALL careerPath value must be in lowercase.**

Content for each video includes:
- Minute: Video Length
- CareerPath: Career Path available for the cohort as specified in `src/common/utils/learningPathData`. (NOTE: must be lowercase)
- Title - Video Title (also known as course title)
- Description - Video Description (also known as course description)
- Thumbnail - Image to display on Classroom video list for each day. The image can be imported `locally from /images/png/classroom/*` or `online`
- Video - Loom share video link `(https://www.loom.com/share/4c4a3c9ed507468b939596af58d12476)` where `4c4a3c9ed507468b939596af58d12476` is the video id from loom.


## Deployment
Finally! We are touching on Deployment.

This app is deploy automatedly to [vercel](https://vercel.com/dashboard) by using `git command` to push to repo.

There are 2 major branches
- `main` - major branch that update production
- `develop` - branch for developing and testing before pushing to production

To push to production, type `git push primary main`. **(NOTE: Please use `primary` instead of `origin` to push incase of any modification)**

## Miscelleneous

**How to gain access to DB to view registered users**
Download `MongoDB Compass` if you don't have it already on your PC. After installing, 
Create a new connection and paste this `mongodb+srv://cslaunchpad_01:9d2blUm0yME0SFst@cslaunchpad-db.ulb0b3i.mongodb.net/careerlaunchpad`.

**To export the collection to google sheet**
- Create a new connection in the URI and paste this `mongodb+srv://cslaunchpad_01:9d2blUm0yME0SFst@cslaunchpad-db.ulb0b3i.mongodb.net/careerlaunchpad`.
- Click on `Connect` button
- After login, click on `Database`
- Click on `careerlaunchpad`
- Click on `users`
- Click on `Collections` at the top navigation bar of the app or Click on the `Export Collection Icon` beside `ADD DATA` button
- Select `Export Full Collection` and Click `SELECT FIELDS`
- Click `SELECT OUTPUT`
- Select `Export Type` **CSV** and `Browse output location`
- Click `EXPORT`
- Click `SHOW FILE` to view the file generated
- For more details, visit [MongoDB Export Documentation](https://www.mongodb.com/docs/compass/current/import-export/)
- Go to [Google Sheet](https://docs.google.com/spreadsheets), Create a new document and Click on `import` under `File` menu to import the CVS file generated
- Voila! You are good to go.

**Design Link**
- Access on Figma using `https://www.figma.com/file/jNiph4lqyZmjhhnIaJIBW9/Testify-Launchpad?node-id=24%3A32`

**Postman Link**
- Access API using `https://documenter.getpostman.com/view/6500233/UzR1Lhyp#18919d69-482b-4511-8c90-dba84036f226`

Project is developed and made with ❤️ by **Tenza**
## Authors

- [@abayomijohn273](https://www.github.com/abayomijohn273)

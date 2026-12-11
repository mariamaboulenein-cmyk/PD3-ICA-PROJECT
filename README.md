# StudyBuddy

**Team_41 · Information & Communication Architecture (BINF 301) · Tutorial group T4**

StudyBuddy is a web app that helps university students find study partners, create and join study groups, manage their study schedule and get reminders for their sessions.

## The problem

Many students struggle to find suitable study partners, organise group study sessions and keep track of their study schedules. StudyBuddy gives them one place to find classmates who study the same courses, join or start a group, and plan and get reminded about sessions.

**Target users:** university and college students who want to connect with classmates and improve their study habits.

## Team and features

| Member | ID | Feature | Pages |
| --- | --- | --- | --- |
| Mariam Saadeddin (team leader) | 19006792 | Home and Create study group | `home.html`, `create-group.html`, `style.css` |
| Belal Elzahed | 19006497 | Login and registration | `index.html`, `create-account.html` |
| Sarah Samer | 19004642 | Search study partners | `search.html` |
| Yehia Aly | 19001449 | Join study groups | `groups.html` |
| Aly Ghazal | 19005232 | Schedules and reminders | `schedule.html`, `schedule-session.html` |
| Retaj Sakr | 19001541 | Notifications | `reminders.html` |
| Youssef Hegazy | 19004174 | Student profile | `profile.html`, `edit-profile.html` |

## PD1 summary

Each feature has two user stories with acceptance criteria, and a wireframe:

- **Login and registration:** create an account with your courses so you can be matched with classmates; log in quickly without re-entering your details.
- **Student profile:** edit your bio, courses and study mode; add and remove weekly availability slots.
- **Search study partners:** search students by course, filter by availability and study mode, and view a partner's profile card before connecting.
- **Create study group:** create a group for a course and add a description so others know its purpose.
- **Join study groups:** browse groups with their subject and member count, and join one (not twice, and not when it's full).
- **Schedules and reminders:** create and view study sessions, and set a reminder before each one.
- **Notifications:** get a reminder before a session starts and a notification when someone invites you to a group.

## The website (PD3)

- 11 HTML pages sharing one stylesheet (`style.css`) and one script (`script.js`).
- Live API: the Home page shows Cairo's current weather from the free [Open-Meteo API](https://open-meteo.com/en/docs).
- Figma prototype: [Pd2-ICA-prototype](https://www.figma.com/proto/KYt42NyT93Qsdv4yEuMgAN/Pd2-ICA-prototype?node-id=15-593)

**To run it:** download the repository and open `index.html` in a browser. The weather card needs an internet connection.

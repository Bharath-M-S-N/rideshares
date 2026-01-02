# Ride Share

This is a Next.js application for Ride Share, an eco-friendly carpooling solution. It's built with Next.js, React, Tailwind CSS, and Firebase for authentication and database.

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v18 or newer is recommended)
- [npm](https://www.npmjs.com/) (which comes with Node.js)
- [Git](https://git-scm.com/)

## Getting Started

To get a copy of the project up and running on your local machine, follow these steps.

### 1. Clone the Repository

First, you'll need to clone the project from its Git repository.

```bash
# Replace <repository-url> with the actual URL from your Git provider (like GitHub)
git clone <repository-url>
```

After cloning, navigate into the project directory:

```bash
# Replace <project-folder-name> with the name of the folder created by git clone
cd <project-folder-name>
```

### 2. Install Dependencies

Once you are inside the project folder, install all the necessary packages using npm.

```bash
npm install
```

### 3. Set Up Environment Variables

The project uses Firebase. The configuration is currently included in the source code. For a production application, you would typically store sensitive keys in an environment file.

*Note: The current setup is ready to run without a `.env` file, but it's good practice to be aware of this.*

### 4. Run the Development Server

Now you can start the local development server.

```bash
npm run dev
```

This will start the application, and you can view it in your browser at [http://localhost:9002](http://localhost:9002).

## How to Test

You can manually test the application by following these steps:

1.  **Sign Up**: Create a new user account as a "Passenger" or "Driver".
2.  **Log In**: Sign out and then log back in with your new credentials.
3.  **Update Profile**: Navigate to the profile page and update your name.
4.  **Navigate**: Click through all the sidebar links to ensure the pages load correctly.

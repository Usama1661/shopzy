Expo Project Setup and Run Instructions
This document provides the steps required to install dependencies and run an Expo project using Yarn. Follow these instructions to get started with your Expo project.

Prerequisites
Before you begin, ensure that you have the following installed on your machine:

Node.js (recommended version 14 or higher)
Yarn (latest version recommended)
Expo CLI (install globally using npm install -g expo-cli)
Getting Started


1. Clone the Repository
First, clone the project repository to your local machine:


```git clone <repository_url>```

```cd momo```


2. Install Dependencies
Use Yarn to install all necessary dependencies:

```yarn install```
This will create a node_modules folder with all required dependencies based on the package.json file.

3. Start the Expo Project
Once the dependencies are installed, you can start the Expo development server:

```yarn start```
This will open the Expo Developer Tools in your browser. From here, you can run the app on an iOS simulator, Android emulator, or your physical device by scanning the QR code.

4. Running on a Specific Platform
Alternatively, you can use the following commands to directly start the app on a specific platform:

For Android:
```yarn android```

For iOS:
```yarn ios```

For Web:
```yarn web```

Additional Scripts
The project may contain additional scripts in the package.json file. You can check these scripts by running:

```yarn run```


Troubleshooting
If you encounter any issues, try the following:

Clear the Cache:
Run ```expo start -c``` to clear the cache and restart the Expo server.

Reinstall Dependencies:
Sometimes, deleting the node_modules folder and reinstalling dependencies can resolve issues:

```rm -rf node_modules```
```yarn install```

License
This project is licensed under the MIT License - see the LICENSE file for details.

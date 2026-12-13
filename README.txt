MY POST WALLET - apni website par lagane ke steps

A) Firebase (console.firebase.google.com)
1. Create project (Google Analytics off).
2. Authentication > Get started > Email/Password ko Enable karein.
3. Firestore Database > Create database > region asia-south1 (Mumbai) > Production mode.
4. Firestore > Rules me ye poora paste karke Publish karein:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}

5. Project settings > Your apps > Web (</>) > app register karein. apiKey, authDomain, projectId, appId config.js me PASTE ki jagah likhein.

B) GitHub (github.com)
6. Account banayein > New repository > naam: my-post-wallet > Public > Create.
7. "uploading an existing file" par tap karke saari files (index.html, config.js, sw.js, manifest.json, icon.png) upload karein > Commit.
8. Settings > Pages > Branch: main, folder: /(root) > Save. 2-5 minute baad link milega.
9. Firebase > Authentication > Settings > Authorized domains me aapka-naam.github.io jodein.

C) iPhone
10. Link Safari me kholein > Share > Add to Home Screen.
11. Home Screen icon se kholein > menu > My Profile > Create account.
12. Purane app ki Backup file: My Profile > Restore from backup.
13. Account banne ke baad: Firebase > Authentication > Settings > User actions > sign-up (create) band kar dein, taaki koi aur account na bana sake.

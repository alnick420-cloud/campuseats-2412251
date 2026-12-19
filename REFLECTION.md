1. Copy one rule from your firestore.rules (the order or the 
menu rule) and explain it line by line: who is allowed, and which 
condition stops everyone else.

        match /users/{uid} {   //To match the users with the uid for the profile
            allow read: if isUser(uid) || isAdmin();  //allow to read user profile if uid matches user's ID or the user is the admin
            allow create: if isUser(uid) && request.resource.data.role == 'student'; 
            allow update: if isAdmin() || (isUser(uid) && request.resource.data.role ==
            resource.data.role);
            allow delete: if isAdmin();
        }

3rd line: allow only if the signed in user is creating own document AND the new document sets role to student
4th line: Admin can change anything, OR if the user is updating own document AND the role field stays the same, meaning
students cannot become vendor by themselves.
5th line: Allow only admins to delete profile. Other users cannot delete their own profile document.


2. For users, vendors, menu and orders: who can read and who 
can write each one, according to your rules?

    	WHO CAN READ	                    WHO CAN WRITE
users	Admin and profile owner         	Admin and profile owner
vendors	Any users	                         vendor owners
menu	Any users   	                    vendor owners
orders	user who ordered, vendor owner	    vendor owner


3. Why is hiding the vendor buttons in React not enough to stop a 
student changing a menu price? What actually stops it?

Anyone can change a menu price even if there is no button using inspect, so hiding the button does not work.
The rules can stop who can change it based on their userID or the lack of one, even if you are using inspect.
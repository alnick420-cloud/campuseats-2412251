REFLECTION WEEK #6

1. Explain, step by step, what happens from the moment you click 
Place order until the new order appears on your Orders page. 
Name the functions in your own code that run, and say why you 
never call setOrders yourself.

a. CheckoutForm submits the form and calls onPlaceOrder(details), which is handlePlaceOrder in CartPage.jsx
b. handlePlaceOrder runs: Calls placeOrders(user, cart, details) from orders.js, placeOrders groups cart items by vendorId, starts
a writeBatch, writes one new document into the orders collection for each vendor, and calls await batch.commit()
c. After the write is successful, it calls clearCart() and navigate('/orders')
d. OrdersPage.jsx renders Orders page
e. useMyOrders() from that file is called and runs  a useEffect and calls subscribeToMyOrder(user.uid, onData, onError) in orders.js
f. subscribeToMyOrders builds the query where('studentUid', '==', uid) and triggers the onSnapShot listener on orders.
g. Firestore confirms the new order document, the onSnapShot listener fires and passes the new list to onData.
h. React re-renders OrdersPage, and the new order appears on screen without any refresh needed

why you never call setOrders yourself:
Firestore is the source here, and onSnapShot is already listening to it. subscribeToMyOrders ensure that, and it already calls onData(orders), which, in turn, calls setOrders

2. Why is orders a top-level collection, and why does each order 
copy vendorName and each item’s name and price instead of 
storing only IDs?

Because customer will directly see these collections. This collection is meant to be shown to customers,
so storing them a IDs would only confuse and push away customers.

3. Your personal feature: which Firestore path and fields hold its 
data, and which line of your code reads it? Paste that line.

Path: vendors/{vendorId}/menu/{itemId}, field used by the feature: "category"(string). Anyone can filter the food according
to their set category, clicking "All" will display all food in a vendor. Code that reads it:
src/services/vendors.js, line 87-98:

export function subscribeToMenuByCategory(vendorId, category, onData, onError) {
    const menuRef = collection(db, 'vendors', vendorId, 'menu')
    const q = category && category !== 'All'
        ? query(menuRef, where('category', '==', category))
        : menuRef

    return onSnapshot(
        q,
        (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
        onError,
    )
}

REFLECTION WEEK #7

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

REFLECTION WEEK #8

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

- features.test.js: It checks if the filter returns only the items in the chosen category, if 'All' returns
every items to the menu. if the filter would return empty for category that doesn't exist, and if the menu
starts with the list of 'All' and shows each unique category on the page.
Bug it can catch: It would catch a bug if 'All' are not showing one or more items in the menu. 

- validation.test.js: 
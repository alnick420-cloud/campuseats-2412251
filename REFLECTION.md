#week 6 reflection
1. Explain, step by step, what happens from the moment you click 
Place order until the new order appears on your Orders page. 
Name the functions in your own code that run, and say why you 
never call setOrders yourself.

Section 2 (design); A2 
evidence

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

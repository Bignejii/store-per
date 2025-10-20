# 🔍 **TROUBLESHOOTING GUIDE**

## Your products aren't loading. Here's how to debug:

### **Step 1: Restart Frontend Server**
```bash
# In your frontend terminal (Ctrl+C to stop, then):
cd Client/frontend
npm run dev
```

### **Step 2: Check Browser Console**
1. Open http://192.168.1.37:5173
2. Press **F12** to open Developer Tools
3. Go to **Console** tab
4. Look for these messages:

**✅ Good Messages:**
```
🔍 API_BASE_URL: http://192.168.1.37:5000/api
📡 Fetching products...
✅ Best Sellers: 8 products
✅ Sale Products: 4 products
```

**❌ Error Messages to Look For:**
```
❌ Error fetching products: Network Error
❌ CORS error
❌ 404 Not Found
❌ Connection refused
```

### **Step 3: Check Network Tab**
1. In Developer Tools, go to **Network** tab
2. Refresh the page
3. Look for API calls to:
   - `http://192.168.1.37:5000/api/products/best-sellers`
   - `http://192.168.1.37:5000/api/products/sale-products`

### **Step 4: Test API Directly**
Open this in your browser:
http://192.168.1.37:5000/api/products

You should see JSON data with product information.

---

## **Quick Fix Options:**

### **Option 1: Use Localhost Instead**
If network IP doesn't work, try: http://localhost:5173

### **Option 2: Check Firewall**
Your Windows Firewall might be blocking network access to port 5000.

### **Option 3: Backend Not Network Accessible**
Backend might only be listening on localhost, not network interface.

---

## **Tell me what you see in the Console!**
Check the browser console and let me know what error messages you see.
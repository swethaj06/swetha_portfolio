# EmailJS Setup Guide

This guide will help you set up EmailJS for the contact form in your portfolio.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Email Service

1. After logging in, go to "Email Services" in the sidebar
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the instructions to connect your email
5. Copy the **Service ID** - you'll need this later

## Step 3: Create Email Template

1. Go to "Email Templates" in the sidebar
2. Click "Create New Template"
3. Design your template with these variables:
   ```
   From: {{from_name}} ({{from_email}})
   
   Message:
   {{message}}
   ```
4. In the settings:
   - Set "To Email" to: `swethaj723@gmail.com`
   - Set a subject like: "New Portfolio Contact from {{from_name}}"
5. Save the template and copy the **Template ID**

## Step 4: Get Public Key

1. Go to "Account" in the sidebar
2. Find "API Keys" section
3. Copy your **Public Key**

## Step 5: Update Contact.jsx

1. Open `src/components/Contact.jsx`
2. Find these lines (around line 26-28):
   ```javascript
   const serviceId = 'YOUR_SERVICE_ID';
   const templateId = 'YOUR_TEMPLATE_ID';
   const publicKey = 'YOUR_PUBLIC_KEY';
   ```
3. Replace with your actual credentials:
   ```javascript
   const serviceId = 'service_xxxxxxx';  // Your Service ID
   const templateId = 'template_xxxxxxx'; // Your Template ID
   const publicKey = 'xxxxxxxxxxxxxx';    // Your Public Key
   ```

## Step 6: Enable EmailJS Code

In the same file (`Contact.jsx`), find the commented EmailJS code (around line 45-55) and uncomment it:

**Remove the `/*` and `*/` comments around:**
```javascript
emailjs.send(serviceId, templateId, templateParams, publicKey)
  .then((response) => {
    console.log('SUCCESS!', response.status, response.text);
    setStatus({ loading: false, success: true, error: false });
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus({ loading: false, success: false, error: false }), 5000);
  })
  .catch((error) => {
    console.error('FAILED...', error);
    setStatus({ loading: false, success: false, error: true });
    setTimeout(() => setStatus({ loading: false, success: false, error: false }), 5000);
  });
```

**And comment out or remove the simulated success code:**
```javascript
// Remove or comment this section:
/*
setTimeout(() => {
  setStatus({ loading: false, success: true, error: false });
  setFormData({ name: '', email: '', message: '' });
  setTimeout(() => setStatus({ loading: false, success: false, error: false }), 5000);
}, 1500);
*/
```

## Step 7: Test the Contact Form

1. Save all changes
2. The development server should automatically reload
3. Navigate to the Contact section
4. Fill out the form with test data
5. Click "Send Message"
6. Check your email inbox for the message!

## Troubleshooting

### Issue: Emails not being received
- Check spam/junk folder
- Verify Service ID, Template ID, and Public Key are correct
- Make sure your email service is properly connected in EmailJS dashboard
- Check browser console for error messages

### Issue: "Failed to send message" error
- Verify all credentials are correctly entered
- Check if you have enough quota (free tier: 200 emails/month)
- Ensure template variables match exactly

### Issue: CORS errors
- EmailJS should handle CORS automatically
- If issues persist, check EmailJS documentation

## Free Tier Limitations

- 200 emails per month
- 2 email services
- 2 email templates
- Standard support

For more emails, consider upgrading to a paid plan.

## Alternative Email Services

If you prefer not to use EmailJS, you can also integrate:
- **FormSpree** (https://formspree.io/)
- **Getform** (https://getform.io/)
- **Web3Forms** (https://web3forms.com/)

## Support

For more help, visit:
- EmailJS Documentation: https://www.emailjs.com/docs/
- EmailJS Support: https://www.emailjs.com/support/

---

Good luck with your portfolio! 🚀

# How to Enable Email Sending with Resend

To enable the contact form to send emails, you need to sign up for a free Resend account and add your API key to this project.

## 1. Create a Resend Account

1.  Go to [resend.com](https://resend.com/) and sign up for a free account.
2.  During onboarding, you can skip the domain verification for now. You'll be able to send emails to your own email address without it.

## 2. Get Your API Key

1.  After signing up, go to the "API Keys" section in the Resend dashboard.
2.  Click "Create API Key".
3.  Give it a name (e.g., "WebAura Portfolio") and set the permissions to "Sending access".
4.  Click "Create" and copy the API key. **You will only see this key once.**

## 3. Add the API Key to your project

1.  In your Firebase Studio IDE, open the "Secrets" panel in the left sidebar. It looks like a key icon.
2.  Click "Add new secret".
3.  For the **Name**, enter `RESEND_API_KEY`.
4.  For the **Value**, paste the API key you copied from Resend.
5.  Click "Save".

That's it! Your contact form should now be able to send emails to your inbox.

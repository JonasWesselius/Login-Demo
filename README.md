# Next.js Login Demo with shadcn/ui

This is a login page I built with Next.js. It's got a cool animated background, smooth theme switching, and a dashboard you can only see after logging in. I used shadcn/ui components to show my understanding in that regard.

##  Features

- **Modern UI**: Built with shadcn/ui components for a professional look
- **Theme System**: Light, dark, and system theme support with smooth transitions
- **Animated Background**: Dynamic floating orbs and particles with smooth animations
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Authentication Flow**: Client-side login validation with optional backend integration
- **Protected Routes**: Dashboard page with authentication checks
- **Toast Notifications**: User feedback using Sonner
- **TypeScript**: Full type safety throughout the application

##  What I Used

- **Next.js 14** - The main framework 
- **TypeScript** - For type safety 
- **Tailwind CSS** - For styling
- **shadcn/ui** - For components
- **Lucide React** - Nice icons
- **Sonner** - For those toast notifications
- **React Hooks** - useState, useEffect, etc.

## 📁 Project Structure

```
login-demo/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Login page
│   │   ├── dashboard/        # Protected dashboard
│   │   │   └── page.tsx
│   │   ├── layout.tsx        # Root layout
│   │   ├── globals.css       # Global styles
│   ├── components/           # shadcn/ui components
│   └── lib/                  # Utility functions
├── public/                   # Static assets
└── package.json
```


##  How to Run This

### What You Need:
- **Node.js 18+** (I used 18.17.0)
- **npm** (comes with Node.js)

### Steps:
1. **Get the code**
   ```bash
   git clone <your-repo-url>
   cd login-demo
   ```

2. **Install stuff**
   ```bash
   npm install
   ```

3. **Start it up**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Go to [http://localhost:3000](http://localhost:3000)


### How It Works:
- **Demo Mode**: Works right away - just fake login data
- **Real Backend**: Set `NEXT_PUBLIC_API_URL` to point to your PHP/Docker backend

##  How to Use

### Login:
1. Type in any email/password
2. Use the theme dropdown to switch between light/dark
3. Check "Remember me" if you want it to save your email
4. Click login and you'll go to the dashboard!

### Dashboard:
- Only shows up after you log in
- Shows your email and some fake data
- You can change themes here too
- Has a logout button to go back


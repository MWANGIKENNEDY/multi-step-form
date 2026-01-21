# URL-Based Multi-Stage Form (Next.js)

A learning-focused multi-stage form where the current step is controlled by URL search parameters instead of React state.

## 🚀 Tech Stack

- **Next.js** (App Router)
- **React + TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Framer Motion**

## 🧠 Why Use URL Params?

Using URL parameters:
- Makes steps **shareable**
- **Preserves state** on page refresh
- Teaches **real-world navigation patterns**
- Avoids unnecessary UI state

**Example:** `/form?step=2` 

## 🧩 Features

- ✅ Step-based form navigation
- ✅ URL-driven step control
- ✅ Forward and backward navigation
- ✅ Animated step transitions
- ✅ Simple validation

## 🏗 Project Structure

```
app/
  └── page.tsx
components/
  ├── multi-step-form.tsx
  ├── step-one.tsx
  ├── step-two.tsx
  └── step-three.tsx
```

## 🔄 Step Control Logic

```typescript
const stepParam = Number(searchParams.get("step"))
const step = stepParam >= 1 && stepParam <= 3 ? stepParam : 1
```

The URL is the **single source of truth**.

## 🔀 Navigation (Next / Back)

```typescript
router.push(`?step=${step + 1}`) // Next increases step
router.push(`?step=${step - 1}`) // Back decreases step
```

Browser back/forward buttons work naturally!

## ✨ Animations

Framer Motion is used to animate step changes:

```jsx
<motion.div
  key={step}
  initial={{ opacity: 0, x: 40 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -40 }}
>
```

## 🧪 Validation Strategy

- Required fields validated before navigation
- Validation logic lives in the parent component
- No external form libraries used

## 🚫 What This Project Avoids (Intentionally)

- React Hook Form
- Zod
- Backend APIs
- Database
- Persistent storage

## 🎓 Learning Outcomes

You will learn:
- How to read URL params in Next.js
- How to navigate programmatically
- How to design URL-driven UI state
- How to animate route-based UI changes

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Try the form:**
   - Fill out step 1 and click "Next"
   - Notice the URL changes to `?step=2`
   - Try refreshing the page - you stay on step 2!
   - Use browser back/forward buttons

## 📋 Form Steps

### Step 1: Personal Info
- Full Name (required)
- Email (required)

### Step 2: Lead Info  
- Company Name (required)
- Lead Status: Contacted, Onboarded, Confirmed, Failed (required)

### Step 3: Review & Submit
- Display all entered values
- Submit button (console.log only)

## 🎯 Key Features Demonstrated

- **URL-driven state management**
- **Programmatic navigation with Next.js router**
- **Form validation without external libraries**
- **Smooth animations with Framer Motion**
- **Clean component architecture**
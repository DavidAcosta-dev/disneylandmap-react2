# Disneyland Park Map - Tutorial

Welcome! This tutorial walks through building a small React application, introducing one core concept at a time. Each step is a complete, standalone application located in its own folder.

## Setup

No root-level installation is needed. For any given step, navigate to its folder, install its dependencies, and start the development server.

**Example for Step 1:**

```powershell
cd app-step-01-static
npm install
npm run dev
```

The application for that step will then be running on `http://localhost:5173` (or another port if 5173 is busy).

---

## Step 01: Static Components & Layout

**Folder:** `app-step-01-static`

**Concepts:**

- **Components:** Creating simple, reusable UI pieces (`App.jsx`, `components/LandTile01.jsx`).
- **Props:** Passing data from a parent (`App`) to a child (`LandTile01`).
- **Mapping Data to UI:** Using `.map()` to render a list of components from an array of data.

In this step, we have a hardcoded array of `lands`. The main `App` component iterates over this array and renders a `LandTile01` for each land, passing the land's data as props. The `LandTile01` component is a "presentational" component; it only displays the data it's given.

---

## Step 02: Introducing State

**Folder:** `app-step-02-state`

**Concepts:**

- **`useState` Hook:** Adding state to a component to manage data that can change over time.

We introduce the `useState` hook in `App.jsx` to hold our array of lands.

```jsx
const [lands] = useState(SEED);
```

For now, we are only *reading* from state. The UI looks the same as Step 01, but now the data is officially managed by React. This is the foundation for making our application interactive. The `LandTilePeople02.jsx` component now also displays the number of people in each land.

---

## Step 03: Handling Events

**Folder:** `app-step-03-handlers`

**Concepts:**

- **Event Handlers:** Making UI elements interactive (e.g., responding to button clicks).
- **Passing Functions as Props:** Allowing child components to communicate with and trigger updates in parent components.
- **Updating State:** Using the `setLands` function from `useState` to change the data.

In `App.jsx`, we define a `handleChange` function that knows how to update the number of people for a specific land. We pass this function down to each `LandTileAdjust03` component.

The `LandTileAdjust03` component has buttons that, when clicked, call the `onChange` prop with the land's ID and the new people count. This is a fundamental React pattern: "lifting state up." The parent holds the state and the update logic, and children invoke that logic via functions passed down as props.

---

## Step 04: Rendering Lists with Keys

**Folder:** `app-step-04-lists-keys`

**Concepts:**

- **Nested Data:** Our `lands` data now includes a nested array of `rides`.
- **Keys:** Providing a unique `key` prop when rendering lists of elements, which helps React identify which items have changed, are added, or are removed.

The `LandWithRides04.jsx` component now receives a `land` object that contains a `rides` array. It uses `.map()` again to render a list of rides for each land.

```jsx
<ul className="rides">
  {land.rides.map(r => <li key={r}>{r}</li>)}
</ul>
```

Every ride `<li>` gets a unique `key`. This is crucial for performance and to avoid bugs in more complex scenarios.

---

## Step 05: Derived Data

**Folder:** `app-step-05-derived`

**Concepts:**

- **Derived Data:** Calculating information from existing state rather than storing it in state itself.
- **`useMemo` Hook:** Memoizing a calculation so it only re-runs when its dependencies change.

We want to display the total number of guests in the park. Instead of creating a new state variable for this (`const [totalPeople, setTotalPeople] = useState(0)`), we calculate it directly from the `lands` state.

In `App.jsx`:

```jsx
const totalPeople = useMemo(() => lands.reduce((sum, l) => sum + l.people, 0), [lands]);
```

The total is automatically recalculated whenever the `lands` array changes. `useMemo` ensures this calculation doesn't run on every single render, only when `lands` is updated.

---

## Step 06: Conditional Rendering

**Folder:** `app-step-06-conditional`

**Concepts:**

- **Conditional Rendering:** Showing or hiding UI elements based on certain conditions (e.g., state or props).

We introduce a new piece of state, `showClosed`, to control whether closed rides are visible. A checkbox in `App.jsx` toggles this boolean state.

The `showClosed` value is passed down to the `LandConditional06` component. Inside that component, we use it to filter the rides list before mapping over it.

```jsx
{land.rides
  .filter(r => showClosed || !r.closed)
  .map(r => ( ... ))}
```

This demonstrates how to dynamically change what is rendered based on user interaction.

---

## Step 07: Persistence with `useEffect`

**Folder:** `app-step-07-persistence`

**Concepts:**

- **Side Effects:** Interacting with systems outside of React (like the browser's `localStorage`).
- **`useEffect` Hook:** Running code in response to component lifecycle events (like mounting, updating, or unmounting).

To save the guest data, we use paired `useEffect` hooks. One syncs land counts and the other stores guest status (including a playful wristband record).

In `App.jsx`:

```jsx
// Persist whenever lands change
useEffect(() => {
  localStorage.setItem(LAND_KEY, JSON.stringify(lands));
}, [lands]);

// Persist whenever guest status changes
useEffect(() => {
  localStorage.setItem(STATUS_KEY, JSON.stringify(status));
}, [status]);
```

Each hook runs *after* React commits a render where its dependency array changes.

We also use `loadInitialLands()` and `loadInitialStatus()` to read from `localStorage` when the component first mounts, making both pieces of state persistent across refreshes.

New for this step: an **Exit Park** button toggles `status.inPark` to `false`. A follow-up effect notices the guest is out of the park and, only then, issues a random Disney wristband (Mickey 🐭, Donald 🦆, Goofy 🐶, or Chip & Dale 🐿️). That effect logs a celebratory message to the console, stores the wristband in `localStorage`, and the UI renders the wristband details so students can see the persistence in action. The land panels still show their rides, dining spots, and carts so learners keep context from earlier steps while focusing on persistence.

---

## Step 08: Controlled Inputs and Filtering

**Folder:** `app-step-08-filter`

**Concepts:**

- **Controlled Components:** Form inputs (like `<input>`) whose values are controlled by React state.
- **Filtering Lists:** Using state from a controlled input to filter what is displayed in a list.

We add an `<input>` field to filter rides. Its `value` is tied to a new `filter` state variable, and its `onChange` handler updates that state. The UI shows one aggregated list of every ride in the park (with land metadata) — think expanded rosters like tomorrowland 🚀 or Main Street 🍦 treats — so students see a vibrant list immediately, then watch it shrink as they type.

```jsx
<input
  placeholder="Filter rides..."
  value={filter}
  onChange={e => setFilter(e.target.value)}
/>
```

The `filter` string is passed down to `LandFilter08`, which uses it to filter the list of rides before rendering.

---

## Step 09: `useRef` for DOM Interaction

**Folder:** `app-step-09-ref`

**Concepts:**

- **`useRef` Hook:** Creating a reference to a DOM element.
- **Imperative DOM Manipulation:** Directly calling DOM methods (like `.focus()`).

We want to add a keyboard shortcut (`/` key) to focus the filter input. To do this, we need a direct reference to the `<input>` DOM node.

In `App.jsx`:

1. Create a ref: `const inputRef = useRef(null);`
2. Attach it to the element: `<input ref={inputRef} ... />`
3. Use it in a `useEffect` to add a global keyboard listener. When the `/` key is pressed, we call `inputRef.current.focus()`.

`useRef` provides an "escape hatch" to interact with the DOM directly when needed, without keeping DOM nodes in state.

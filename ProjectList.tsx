// ProjectList.tsx
import React, { useEffect, useState } from "react";
function ProjectList() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    async function fetchProjects() {
      setLoading(true);
      const res = await fetch("https://api.example.com/projects");
      const data = await res.json();
      setProjects(data);
      setLoading(false);
    }
    fetchProjects();
  }, []);
  return (
    <div>
      {" "}
      {loading && <p>Loading projects...</p>}{" "}
      <ul>
        {" "}
        {projects.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}{" "}
      </ul>{" "}
    </div>
  );
}
export default ProjectList;


/**
 * Review notes
 * any[] for state typing - Using any[] for projects is a code smell because it removes type safety. It prevents TypeScript from warning you if the API response doesn’t match your expectations.
 * 
 * Tight coupling of fetch logic with component - The fetchProjects function is directly inside the component. While it works, it makes the component less reusable, harder to test, and mixes concerns (UI + data fetching).
 * 
 * No error handling - code assumes that the API request will always succeed (happy path). If the fetch fails or the JSON is malformed, the component will break.
 * 
 * No cleanup in useEffect - If the component unmounts before the fetch resolves, React will still try to set state (setProjects), which can lead to warnings or memory leaks.
 * 
 */

/**
 * 
 * Suggestions for Improvement
 * Introduce proper typing: Define a Project interface (e.g., { id: string; name: string }). This improves readability and ensures the UI matches the API contract.
 * Add error handling: Catch network or parsing errors and show a fallback UI (like “Failed to load projects”). This is important for user experience.
 * Abstract data fetching: Move the fetch logic into a custom hook (e.g., useProjects()) or a separate service layer. That way, ProjectList focuses only on rendering and not fetching.
 * Handle component unmounts: Use an AbortController or a mounted flag inside useEffect to prevent updating state after unmount.
 */

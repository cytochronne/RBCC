export const campus =
  typeof document !== "undefined" &&
  document.documentElement.hasAttribute("data-campus");

export async function request(path: string, body?: object) {
  const res = await fetch(
    "/api/" + path,
    body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {},
  );
  if (res.status === 401 && !path.startsWith("auth/"))
    window.dispatchEvent(new Event("session-expired"));
  if (!res.ok) throw new Error((await res.json()).detail || "Request failed");
  if (path.startsWith("auth/"))
    window.dispatchEvent(new Event("passenger-changed"));
  return res.json();
}

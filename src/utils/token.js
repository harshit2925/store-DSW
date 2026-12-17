import { useSyncExternalStore } from "react";

function subscribe(callback){
    window.addEventListener("storage", callback);
    return() => window.removeEventListener("storage", callback);
}
export function useToken() {
  return useSyncExternalStore(subscribe, () => localStorage.getItem("token"), () => null);
}

export function saveToken(token) {
  localStorage.setItem("token", token);
  window.dispatchEvent(new Event("storage"));
}

export function removeToken() {
  localStorage.removeItem("token");
  window.dispatchEvent(new Event("storage"));
}
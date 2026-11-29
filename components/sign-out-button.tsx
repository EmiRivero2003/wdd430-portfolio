import { signOut } from "@/auth";

export function SignOutButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button
        type="submit"
        className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
      >
        Sign Out
      </button>
    </form>
  );
}
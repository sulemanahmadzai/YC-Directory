import Link from "next/link";
import Image from "next/image";
import { auth, signOut, signIn } from "@/auth";
import { redirect } from "next/dist/server/api-utils";

async function Navbar() {
  const session = await auth();

  return (
    <>
      <header className=" bg-white shadow-sm">
        <nav className="flex items-center justify-between px-4 py-2">
          <Link href="./">
            <Image src="/logo.png" alt="logo" width={144} height={30} />
          </Link>

          <div className="flex items-center gap-4 text-black">
            {session && session?.user?.name ? (
              <>
                <Link href="/startup/create">Create Startup </Link>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/" });
                  }}
                >
                  <button className="text-black" type="submit">
                    Logout
                  </button>
                </form>
                <Link href={`/user/${session?.user?.id}`}>
                  {session?.user?.name}
                </Link>
              </>
            ) : (
              <form
                action={async () => {
                  "use server";
                  await signIn("github");
                }}
              >
                <button className="text-black" type="submit">
                  Login
                </button>
              </form>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;

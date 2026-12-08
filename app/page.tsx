import UserList from "@/components/UserList";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-4xl font-bold mb-6">Staff Directory</h1>
      <UserList />
    </main>
  );
}

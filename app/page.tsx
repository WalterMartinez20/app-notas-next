// app/notes/page.tsx
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import NotesGrid from "@/components/NotesGrid";
import { getNotesData } from "@/lib/services/serverNotes";

export default async function NotesPage() {
  // Consumimos nuestra función de servicio
  const { notes } = await getNotesData();

  return (
    <div className="min-h-screen bg-[#f8f8f5] font-sans text-slate-900">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8">
          <NotesGrid initialNotes={notes} />
        </main>
      </div>
    </div>
  );
}

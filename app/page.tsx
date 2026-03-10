import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import NotesGrid from "@/components/NotesGrid";
import { getNotesData } from "@/lib/services/serverNotes";
import { NotesProvider } from "@/context/NotesContext";

export default async function NotesPage() {
  // Solo llamamos al servicio (isArchived = false por defecto)
  const { profile, notes } = await getNotesData(false);

  return (
    <div className="min-h-screen bg-[#f8f8f5] font-sans text-slate-900">
      <Header profile={profile} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8">
          {/* Envolvemos el contenido que necesita acceso a las notas */}
          <NotesProvider initialNotes={notes}>
            <NotesGrid />
            {/* Ya no le pasamos initialNotes aquí */}
          </NotesProvider>
        </main>
      </div>
    </div>
  );
}

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import NotesGrid from "@/components/NotesGrid";
import { getNotesData } from "@/lib/services/serverNotes";
import { NotesProvider } from "@/context/NotesContext";

export default async function ArchivePage() {
  // Llamamos al servicio pidiendo las notas archivadas (isArchived = true)
  const { profile, notes } = await getNotesData(true);

  return (
    <div className="min-h-screen bg-[#f8f8f5] font-sans text-slate-900">
      <Header profile={profile} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8">
          {/* hideCreate=true oculta la barra de crear nueva nota en esta vista */}
          <NotesProvider initialNotes={notes}>
            <NotesGrid />
            {/* Ya no le pasamos initialNotes aquí */}
          </NotesProvider>
        </main>
      </div>
    </div>
  );
}

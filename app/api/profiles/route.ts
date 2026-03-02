import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// GET: Obtener el perfil del usuario logueado
export async function GET() {
  const supabase = await createClient();

  // 1. Verificamos quién está haciendo la petición
  const { data: userData, error: authError } = await supabase.auth.getUser();

  if (authError || !userData?.user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  // 2. Buscamos su perfil en la tabla 'profiles'
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userData.user.id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(profile);
}

// PUT: Actualizar el perfil del usuario logueado
export async function PUT(request: Request) {
  const supabase = await createClient();

  // 1. Verificamos autorización
  const { data: userData, error: authError } = await supabase.auth.getUser();

  if (authError || !userData?.user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  // 2. Obtenemos los datos que envías desde el cliente (Postman o tu App)
  const body = await request.json();

  // 3. Actualizamos solo los campos permitidos
  const { data: profile, error } = await supabase
    .from("profiles")
    .update({
      full_name: body.full_name,
      avatar_url: body.avatar_url,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userData.user.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(profile);
}

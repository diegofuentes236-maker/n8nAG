import { NextResponse } from "next/server";
import { updateHandoffStatus } from "@/lib/data-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "Faltan parámetros obligatorios (id, status)" },
        { status: 400 }
      );
    }

    const success = await updateHandoffStatus(id, status);

    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { error: "No se pudo actualizar la derivación. Asegúrese de que el ID es correcto." },
        { status: 404 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import {
  createServerSupabaseClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid enquiry details.";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const payload = {
      full_name: parsed.data.full_name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      service: parsed.data.service,
      preferred_destination: parsed.data.preferred_destination || null,
      travel_date: parsed.data.travel_date || null,
      travellers: parsed.data.travellers,
      requirements: parsed.data.requirements || null,
      package_title: parsed.data.package_title || null,
      status: "New",
    };

    if (!isSupabaseServerConfigured()) {
      // Allow graceful local preview when Supabase credentials are not yet configured.
      return NextResponse.json(
        {
          success: true,
          stored: false,
          message:
            "Enquiry validated. Connect Supabase environment variables to persist enquiries to the database.",
        },
        { status: 201 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Database connection unavailable." },
        { status: 500 }
      );
    }

    const { error } = await supabase.from("enquiries").insert(payload);

    if (error) {
      return NextResponse.json(
        { error: "Unable to save your enquiry right now. Please try WhatsApp." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, stored: true },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Malformed request payload." },
      { status: 400 }
    );
  }
}

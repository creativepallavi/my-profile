
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      console.error("Web3Forms access key is missing");

      return NextResponse.json(
        { success: false, message: "Server access key is missing." },
        { status: 500 }
      );
    }

    const formData = await request.formData();

    formData.set("access_key", accessKey);

    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      console.error("Web3Forms error:", result);

      return NextResponse.json(
        {
          success: false,
          message: result.message || "Form submission failed.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully!",
    });

  } catch (error) {
    console.error("API error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 }
    );
  }
}
